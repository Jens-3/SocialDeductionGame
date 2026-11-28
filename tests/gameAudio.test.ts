import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
	type AudioStatus,
	GameAudio,
	type GameAudioOptions,
} from "../src/gui/gameAudio";

class Param {
	value = 0;
	setValueAtTime = vi.fn();
	linearRampToValueAtTime = vi.fn();
	exponentialRampToValueAtTime = vi.fn();
	setTargetAtTime = vi.fn();
}
class Gain {
	gain = new Param();
	connect = vi.fn();
	disconnect = vi.fn();
}
class Oscillator {
	frequency = new Param();
	type = "sine";
	onended: (() => void) | null = null;
	connect = vi.fn();
	disconnect = vi.fn();
	#timer?: ReturnType<typeof setTimeout>;
	start = vi.fn();
	stop = vi.fn((when = Date.now() / 1000) => {
		clearTimeout(this.#timer);
		this.#timer = setTimeout(
			() => this.onended?.(),
			Math.max(0, when * 1000 - Date.now()),
		);
	});
}
class Context {
	state = "running";
	sampleRate = 48000;
	destination = {};
	get currentTime() {
		return Date.now() / 1000;
	}
	oscillators: Oscillator[] = [];
	bufferSources: (Oscillator & { buffer: AudioBuffer | null })[] = [];
	createBuffer = vi.fn(
		(_channels: number, length: number, sampleRate: number) => {
			const samples = new Float32Array(length);
			return {
				length,
				sampleRate,
				getChannelData: () => samples,
			} as unknown as AudioBuffer;
		},
	);
	createBufferSource() {
		const source = Object.assign(new Oscillator(), {
			buffer: null as AudioBuffer | null,
		});
		this.bufferSources.push(source);
		this.recordPeakVoices();
		return source;
	}
	gains: Gain[] = [];
	peakVoices = 0;
	createGain() {
		const gain = new Gain();
		this.gains.push(gain);
		return gain;
	}
	createOscillator() {
		const oscillator = new Oscillator();
		this.oscillators.push(oscillator);
		this.recordPeakVoices();
		return oscillator;
	}
	recordPeakVoices() {
		this.peakVoices = Math.max(
			this.peakVoices,
			[...this.oscillators, ...this.bufferSources].filter(
				(o) => o.onended !== null,
			).length + 1,
		);
	}
	resume = vi.fn(() => {
		this.state = "running";
		return Promise.resolve();
	});
	suspend = vi.fn(() => {
		this.state = "suspended";
		return Promise.resolve();
	});
	close = vi.fn(() => {
		this.state = "closed";
		return Promise.resolve();
	});
}
const base: GameAudioOptions = {
	gameId: "test",
	phase: "day",
	active: true,
	musicEnabled: true,
	effectsEnabled: true,
	musicVolume: 0.25,
	effectsVolume: 0.4,
};
let context: Context;
let factory: ReturnType<typeof vi.fn<() => AudioContext>>;
let audio: GameAudio;
beforeEach(() => {
	vi.useFakeTimers();
	vi.setSystemTime(0);
	context = new Context();
	factory = vi.fn(() => context as unknown as AudioContext);
	audio = new GameAudio(factory);
});
afterEach(() => {
	audio.close();
	vi.clearAllTimers();
	vi.useRealTimers();
});

it("does not allocate audio while disabled, with setup music only, or before a gesture", () => {
	audio.configure({ ...base, musicEnabled: false, effectsEnabled: false });
	audio.activate();
	audio.configure({ ...base, phase: "setup", effectsEnabled: false });
	expect(factory).not.toHaveBeenCalled();
	const blocked = new GameAudio(factory);
	const statuses: AudioStatus[] = [];
	blocked.subscribe((s) => statuses.push(s));
	blocked.configure(base);
	expect(factory).not.toHaveBeenCalled();
	expect(statuses.at(-1)).toBe("blocked");
	blocked.close();
});

it("bounds all voices, releases finished nodes and closes on mute", async () => {
	audio.activate();
	audio.configure(base);
	await vi.advanceTimersByTimeAsync(30000);
	audio.configure({ ...base, phase: "night" });
	await vi.advanceTimersByTimeAsync(30000);
	expect(context.peakVoices).toBeLessThanOrEqual(6);
	expect(context.oscillators.length).toBeGreaterThan(20);
	expect(context.oscillators[0].disconnect).toHaveBeenCalled();
	audio.configure({ ...base, musicEnabled: false, effectsEnabled: false });
	expect(context.close).toHaveBeenCalledOnce();
	expect(context.oscillators.every((o) => o.onended === null)).toBe(true);
	await vi.advanceTimersByTimeAsync(0);
	expect(vi.getTimerCount()).toBe(0);
});

it("keeps a single context ready between effects", async () => {
	const options = { ...base, musicEnabled: false };
	audio.activate();
	audio.configure(options);
	expect(factory).toHaveBeenCalledOnce();
	audio.configure({ ...options, phase: "night" });
	expect(context.oscillators).toHaveLength(2);
	await vi.advanceTimersByTimeAsync(1500);
	expect(context.state).toBe("running");
	expect(context.suspend).not.toHaveBeenCalled();
	audio.configure(options);
	await Promise.resolve();
	expect(factory).toHaveBeenCalledOnce();
	expect(context.oscillators).toHaveLength(4);
});

it("does not play an event on load, volume changes, or return from background", async () => {
	const options = { ...base, musicEnabled: false };
	audio.configure(options);
	expect(factory).not.toHaveBeenCalled();
	audio.activate();
	audio.configure({ ...options, effectsVolume: 0.2 });
	audio.configure({ ...options, active: false });
	expect(context.state).toBe("suspended");
	audio.configure(options);
	await Promise.resolve();
	expect(factory).toHaveBeenCalledOnce();
	expect(context.state).toBe("running");
	expect(context.oscillators).toHaveLength(0);
	expect(context.bufferSources).toHaveLength(0);
});

it("silences voices and scheduling while in background, then resumes music", async () => {
	audio.activate();
	audio.configure(base);
	audio.configure({ ...base, active: false });
	expect(context.state).toBe("suspended");
	expect(context.oscillators.every((o) => o.onended === null)).toBe(true);
	const count = context.oscillators.length;
	await vi.advanceTimersByTimeAsync(5000);
	expect(context.oscillators).toHaveLength(count);
	audio.configure(base);
	await Promise.resolve();
	expect(context.state).toBe("running");
	expect(context.oscillators.length).toBeGreaterThan(count);
});

it("handles a resume resolving after the app has entered background", async () => {
	context.state = "suspended";
	let resolve!: () => void;
	context.resume.mockImplementation(
		() =>
			new Promise<void>((r) => {
				resolve = () => {
					context.state = "running";
					r();
				};
			}),
	);
	audio.activate();
	audio.configure(base);
	audio.configure({ ...base, active: false });
	resolve();
	await Promise.resolve();
	expect(context.oscillators).toHaveLength(0);
	expect(context.state).toBe("suspended");
});

it("reports unavailable audio without breaking the game", () => {
	const unavailable = new GameAudio(() => {
		throw new Error("Not supported");
	});
	const statuses: AudioStatus[] = [];
	unavailable.subscribe((s) => statuses.push(s));
	unavailable.activate();
	expect(() => unavailable.configure(base)).not.toThrow();
	expect(statuses.at(-1)).toBe("unavailable");
	unavailable.close();
});

it("handles blocked browser autoplay and supports manual retry", async () => {
	context.state = "suspended";
	context.resume.mockRejectedValueOnce(new Error("NotAllowed"));
	const statuses: AudioStatus[] = [];
	audio.subscribe((s) => statuses.push(s));
	audio.activate();
	audio.configure(base);
	await Promise.resolve();
	await Promise.resolve();
	expect(statuses.at(-1)).toBe("blocked");
	audio.activate();
	await Promise.resolve();
	expect(context.oscillators).toHaveLength(2);
});

it("plays an unpitched click in setup and reuses its buffer after inactivity", async () => {
	const options = { ...base, phase: "setup" as const, musicEnabled: false };
	audio.configure(options);
	expect(audio.pressButton(false)).toBe(false);
	expect(factory).not.toHaveBeenCalled();
	audio.pressButton();
	expect(factory).toHaveBeenCalledOnce();
	expect(context.oscillators).toHaveLength(0);
	expect(context.bufferSources).toHaveLength(1);
	const source = context.bufferSources[0];
	expect(source.stop.mock.calls[0][0]).toBeCloseTo(0.03);
	const samples = source.buffer?.getChannelData(0) ?? [];
	expect(samples).toHaveLength(1200);
	expect(Math.max(...samples)).toBeGreaterThan(0.5);
	expect(Math.min(...samples)).toBeLessThan(-0.5);
	expect(source.connect).toHaveBeenCalledWith(context.gains[2]);
	expect(context.gains[2].connect).toHaveBeenCalledWith(context.gains[1]);
	await vi.advanceTimersByTimeAsync(100);
	expect(source.disconnect).toHaveBeenCalledOnce();
	await vi.advanceTimersByTimeAsync(1200);
	expect(audio.pressButton(false)).toBe(true);
	expect(context.resume).not.toHaveBeenCalled();
	expect(factory).toHaveBeenCalledOnce();
	expect(context.bufferSources).toHaveLength(2);
	expect(context.createBuffer).toHaveBeenCalledOnce();
	expect(context.bufferSources[1].buffer).toBe(source.buffer);
});

it("plays a cold-start button tone even if the click has already opened a new screen", async () => {
	const options = { ...base, musicEnabled: false, phase: "setup" as const };
	let finishResume!: () => void;
	const resumed = new Promise<void>((resolve) => {
		finishResume = resolve;
	});
	context.state = "suspended";
	context.resume.mockReturnValue(resumed);
	audio.configure(options);
	expect(audio.pressButton()).toBe(true);
	audio.configure({ ...base, gameId: "new-game" });
	expect(context.bufferSources).toHaveLength(0);
	context.state = "running";
	finishResume();
	await resumed;
	expect(context.bufferSources).toHaveLength(1);
});

it("does not allocate a button tone when effects are disabled, muted or inactive", () => {
	for (const override of [
		{ effectsEnabled: false },
		{ effectsVolume: 0 },
		{ active: false },
	]) {
		audio.configure({ ...base, musicEnabled: false, ...override });
		audio.pressButton();
	}
	expect(factory).not.toHaveBeenCalled();
});

it("throttles rapid button presses and retains the shared voice limit", async () => {
	audio.activate();
	audio.configure(base);
	for (let i = 0; i < 20; i++) audio.pressButton();
	expect(context.oscillators).toHaveLength(2);
	expect(context.bufferSources).toHaveLength(1);
	for (let i = 0; i < 20; i++) {
		await vi.advanceTimersByTimeAsync(60);
		audio.pressButton();
	}
	expect(factory).toHaveBeenCalledOnce();
	expect(context.peakVoices).toBeLessThanOrEqual(6);
});
