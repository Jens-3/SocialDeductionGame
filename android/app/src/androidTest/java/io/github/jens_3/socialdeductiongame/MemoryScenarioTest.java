package io.github.jens_3.socialdeductiongame;

import android.webkit.WebView;
import androidx.test.core.app.ActivityScenario;
import androidx.test.platform.app.InstrumentationRegistry;
import androidx.test.ext.junit.runners.AndroidJUnit4;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicReference;
import org.json.JSONObject;
import org.junit.Test;
import org.junit.runner.RunWith;

/** Host-driven checkpoints. No profiler or debug bridge is enabled in production. */
@RunWith(AndroidJUnit4.class)
public class MemoryScenarioTest {
    private String directory;
    private String shell(String command) throws Exception {
        android.os.ParcelFileDescriptor descriptor = InstrumentationRegistry.getInstrumentation().getUiAutomation().executeShellCommand(command);
        try (java.io.InputStream input = new android.os.ParcelFileDescriptor.AutoCloseInputStream(descriptor)) {
            java.io.ByteArrayOutputStream output = new java.io.ByteArrayOutputStream();
            byte[] buffer = new byte[4096];
            int length;
            while ((length = input.read(buffer)) != -1) output.write(buffer, 0, length);
            return output.toString("UTF-8");
        }
    }
    private void state(int stage, String status, String evidence) throws Exception {
        JSONObject object = new JSONObject().put("stage", stage).put("status", status).put("evidence", evidence);
        String encoded = android.util.Base64.encodeToString(object.toString().getBytes(StandardCharsets.UTF_8), android.util.Base64.NO_WRAP);
        shell("sh " + directory + "/write-state.sh " + encoded);
    }
    private void waitContinue(int stage) throws Exception {
        long deadline = System.nanoTime() + TimeUnit.SECONDS.toNanos(180);
        String signal = directory + "/continue-" + stage;
        while (!shell("ls " + signal).trim().equals(signal)) {
            if (System.nanoTime() > deadline) throw new AssertionError("Host timeout at " + stage);
            Thread.sleep(500);
        }
    }
    private String evaluate(WebView view, String code) throws Exception {
        CountDownLatch latch = new CountDownLatch(1);
        AtomicReference<String> value = new AtomicReference<>();
        view.post(() -> view.evaluateJavascript(code, result -> { value.set(result); latch.countDown(); }));
        if (!latch.await(20, TimeUnit.SECONDS)) throw new AssertionError("JS timeout");
        return value.get();
    }
    private void waitTrue(WebView view, String expression) throws Exception {
        long deadline = System.nanoTime() + TimeUnit.SECONDS.toNanos(45);
        while (!"true".equals(evaluate(view, expression))) {
            String encodedTap = evaluate(view, "JSON.stringify(window.__memoryTap || null)");
            String decodedTap = (String) new org.json.JSONTokener(encodedTap).nextValue();
            if (!"null".equals(decodedTap)) {
                JSONObject tap = new JSONObject(decodedTap);
                int[] location = new int[2];
                AtomicReference<Float> scale = new AtomicReference<>();
                InstrumentationRegistry.getInstrumentation().runOnMainSync(() -> {
                    view.getLocationOnScreen(location);
                    scale.set((float)view.getWidth() / (float)tap.optDouble("width", view.getWidth()));
                });
                float x = location[0] + (float)tap.getDouble("x") * scale.get();
                float y = location[1] + (float)tap.getDouble("y") * scale.get();
                long now = android.os.SystemClock.uptimeMillis();
                android.view.MotionEvent down = android.view.MotionEvent.obtain(now, now, android.view.MotionEvent.ACTION_DOWN, x, y, 0);
                android.view.MotionEvent up = android.view.MotionEvent.obtain(now, now + 40, android.view.MotionEvent.ACTION_UP, x, y, 0);
                InstrumentationRegistry.getInstrumentation().sendPointerSync(down);
                InstrumentationRegistry.getInstrumentation().sendPointerSync(up);
                down.recycle(); up.recycle();
                evaluate(view, "window.__memoryTap=null");
            }
            if (System.nanoTime() > deadline) throw new AssertionError("Readiness timeout: " + expression);
            Thread.sleep(100);
        }
    }
    @Test public void measureScenario() throws Exception {
        directory = InstrumentationRegistry.getArguments().getString("directory");
        if (directory == null || !directory.matches("/data/local/tmp/memory-scenario-[a-z0-9-]+")) throw new AssertionError("Invalid test exchange directory");
        try {
            state(0, "starting", "Activity launch");
            try (ActivityScenario<MainActivity> scenario = ActivityScenario.launch(MainActivity.class)) {
                AtomicReference<WebView> reference = new AtomicReference<>();
                scenario.onActivity(activity -> reference.set(activity.getBridge().getWebView()));
                WebView view = reference.get();
                waitTrue(view, "!!document.querySelector('[data-testid=\"home-continue\"]')");
                String script = shell("cat " + directory + "/scenario.js");
                String fixture = shell("cat " + directory + "/fixture.json");
                String audioMode = InstrumentationRegistry.getArguments().getString("audio", "off");
                evaluate(view, "window.__memoryAudioMode=" + JSONObject.quote(audioMode) + ";window.__memoryFixture=" + JSONObject.quote(fixture) + ";" + script);
                for (int stage = 0; stage < 14; stage++) {
                    if (stage > 0) state(stage, "starting", "action");
                    evaluate(view, "window.__memoryResult=null;window.__memoryStep(" + stage + ").then(v=>window.__memoryResult={ok:true,evidence:v}).catch(e=>window.__memoryResult={ok:false,error:String(e)});void 0");
                    waitTrue(view, "window.__memoryResult!==null");
                    String encoded = evaluate(view, "JSON.stringify(window.__memoryResult)");
                    String decoded = (String) new org.json.JSONTokener(encoded).nextValue();
                    JSONObject result = new JSONObject(decoded);
                    String encodedAudio = evaluate(view, "JSON.stringify(window.__memoryAudioProbe?.() ?? null)");
                    String decodedAudio = (String) new org.json.JSONTokener(encodedAudio).nextValue();
                    if (!"null".equals(decodedAudio)) result.put("audio", new JSONObject(decodedAudio));
                    if (!result.getBoolean("ok")) throw new AssertionError(result.toString());
                    state(stage, "ready", result.toString());
                    waitContinue(stage);
                }
                if ("on".equals(audioMode)) {
                    InstrumentationRegistry.getInstrumentation().sendKeyDownUpSync(android.view.KeyEvent.KEYCODE_HOME);
                    waitTrue(view, "window.__memoryAudioProbe().states.includes('suspended') && window.__memoryAudioProbe().voices===0");
                    String background = evaluate(view, "JSON.stringify(window.__memoryAudioProbe())");
                    android.content.Context context = InstrumentationRegistry.getInstrumentation().getTargetContext();
                    context.startActivity(new android.content.Intent(context, MainActivity.class).addFlags(android.content.Intent.FLAG_ACTIVITY_NEW_TASK | android.content.Intent.FLAG_ACTIVITY_REORDER_TO_FRONT));
                    waitTrue(view, "window.__memoryAudioProbe().states.includes('running')");
                    evaluate(view, "window.__memoryCleanupResult=null;window.__memoryCleanupAudio().then(v=>window.__memoryCleanupResult={ok:true,audio:v}).catch(e=>window.__memoryCleanupResult={ok:false,error:String(e)});void 0");
                    waitTrue(view, "window.__memoryCleanupResult!==null");
                    if (!"true".equals(evaluate(view, "window.__memoryCleanupResult.ok===true"))) {
                        throw new AssertionError("Audio controls: " + evaluate(view, "JSON.stringify(window.__memoryCleanupResult)"));
                    }
                    state(14, "complete", "Background suspended: " + background + "; mute released context: " + evaluate(view, "JSON.stringify(window.__memoryCleanupResult)"));
                } else state(14, "complete", "All assertions passed; no audio context created");
            }
        } catch (Throwable error) {
            state(-1, "failed", error.toString());
            throw error;
        }
    }
}
