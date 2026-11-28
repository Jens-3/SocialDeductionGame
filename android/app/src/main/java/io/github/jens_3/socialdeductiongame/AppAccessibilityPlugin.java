package io.github.jens_3.socialdeductiongame;

import android.view.ViewTreeObserver;
import android.view.accessibility.AccessibilityManager;
import android.webkit.WebView;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "AppAccessibility")
public class AppAccessibilityPlugin extends Plugin {
    @PluginMethod
    public void waitForWindow(PluginCall call) {
        WebView webView = getBridge().getWebView();
        webView.post(() -> {
            AccessibilityManager manager = getContext().getSystemService(AccessibilityManager.class);
            if (manager == null || !manager.isTouchExplorationEnabled()) {
                resolve(call, false);
                return;
            }
            if (webView.hasWindowFocus()) {
                afterWindowReturn(webView, call);
                return;
            }
            waitForWindowFocus(webView, call);
        });
    }

    private static void waitForWindowFocus(WebView webView, PluginCall call) {
        ViewTreeObserver observer = webView.getViewTreeObserver();
        class WindowFocusListener implements ViewTreeObserver.OnWindowFocusChangeListener, Runnable {
            private boolean finished;

            @Override
            public void onWindowFocusChanged(boolean hasFocus) {
                if (hasFocus) finish(true);
            }

            @Override
            public void run() {
                finish(false);
            }

            private void finish(boolean hasFocus) {
                if (finished) return;
                finished = true;
                webView.removeCallbacks(this);
                if (observer.isAlive()) observer.removeOnWindowFocusChangeListener(this);
                if (hasFocus) afterWindowReturn(webView, call);
                else resolve(call, false);
            }
        }
        WindowFocusListener listener = new WindowFocusListener();
        observer.addOnWindowFocusChangeListener(listener);
        webView.postDelayed(listener, 1500);
    }

    private static void afterWindowReturn(WebView webView, PluginCall call) {
        // TalkBack processes the system window transition before it accepts the new target.
        webView.postDelayed(() -> resolve(call, webView.hasWindowFocus()), 550);
    }

    private static void resolve(PluginCall call, boolean ready) {
        JSObject result = new JSObject();
        result.put("ready", ready);
        call.resolve(result);
    }
}
