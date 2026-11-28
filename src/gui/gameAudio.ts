export type AudioPhase = "setup" | "day" | "night";
export type AudioStatus = "off" | "playing" | "blocked" | "unavailable";
export type GameAudioOptions = {
	gameId: string;
	phase: AudioPhase;
	active: boolean;
	musicEnabled: boolean;
	effectsEnabled: boolean;
	musicVolume: number;
	effectsVolume: number;
};

type Voice = {
	source: OscillatorNode | AudioBufferSourceNode;
	envelope: GainNode;
	music: boolean;
};
const dayNotes = [
	[48, 55],
	[52, 59],
	[50, 57],
	[55, 62],
];
const nightNotes = [
	[45, 52],
	[48, 55],
	[43, 50],
	[47, 54],
];
const frequency = (note: number) => 440 * 2 ** ((note - 69) / 12);

/** Procedural music and effects: no audio files or external synth. */
export class GameAudio {
	#context?: AudioContext;
	#music?: GainNode;
	#effects?: GainNode;
	#clickBuffer?: AudioBuffer;
	#voices = new Set<Voice>();
	#timer?: ReturnType<typeof setInterval>;
	#options?: GameAudioOptions;
	#beat = 0;
	#nextBeat = 0;
	#unlocked = false;
	#status: AudioStatus = "off";
	#listener?: (status: AudioStatus) => void;
	#generation = 0;
	#phaseGeneration = 0;
	#lastButtonAt = -Infinity;
	constructor(private readonly createContext = () => new AudioContext()) {}

	subscribe(listener: (status: AudioStatus) => void): () => void {
		this.#listener = listener;
		listener(this.#status);
		return () => {
			this.#listener = undefined;
		};
	}

	configure(options: GameAudioOptions): void {
		const previous = this.#options;
		this.#options = options;
		if (!this.#audible()) {
			this.close();
			return;
		}
		if (!options.active) {
			this.#pause();
			return;
		}
		const changed =
			previous?.gameId === options.gameId && previous.phase !== options.phase;
		if (changed || previous?.gameId !== options.gameId) {
			this.#phaseGeneration++;
			this.#stopMusic();
			this.#beat = 0;
		}
		if (!this.#wantsMusic()) this.#stopMusic();
		this.#setVolumes();
		if (
			changed &&
			previous.active &&
			options.phase !== "setup" &&
			options.effectsEnabled &&
			options.effectsVolume > 0
		) {
			void this.#start("phase");
		} else if (this.#wantsMusic() || (this.#unlocked && this.#wantsEffects())) {
			this.#start(false);
		} else if (this.#context) this.#pause();
	}

	activate(): void {
		this.#unlocked = true;
		if (this.#wantsMusic() || this.#wantsEffects()) this.#start(false);
		else if (this.#status === "blocked") this.#report("off");
	}

	pressButton(allowStart = true): boolean {
		if (
			!this.#wantsEffects() ||
			(!allowStart && this.#context?.state !== "running")
		)
			return false;
		this.#unlocked = true;
		this.#start("button");
		return true;
	}

	close(): void {
		this.#pause();
		const context = this.#context;
		this.#context = undefined;
		this.#music = undefined;
		this.#effects = undefined;
		this.#clickBuffer = undefined;
		this.#lastButtonAt = -Infinity;
		if (context && context.state !== "closed")
			void context.close().catch(() => {});
		this.#report("off");
	}

	#audible(): boolean {
		const o = this.#options;
		return (
			!!o &&
			((o.musicEnabled && o.musicVolume > 0) ||
				(o.effectsEnabled && o.effectsVolume > 0))
		);
	}
	#wantsMusic(): boolean {
		const o = this.#options;
		return (
			!!o?.active && o.phase !== "setup" && o.musicEnabled && o.musicVolume > 0
		);
	}
	#wantsEffects(): boolean {
		const o = this.#options;
		return !!o?.active && o.effectsEnabled && o.effectsVolume > 0;
	}
	#report(status: AudioStatus): void {
		if (status === this.#status) return;
		this.#status = status;
		this.#listener?.(status);
	}
	#setVolumes(): void {
		if (!this.#context || !this.#options) return;
		this.#music?.gain.setTargetAtTime(
			this.#options.musicEnabled ? this.#options.musicVolume : 0,
			this.#context.currentTime,
			0.03,
		);
		this.#effects?.gain.setTargetAtTime(
			this.#options.effectsEnabled ? this.#options.effectsVolume : 0,
			this.#context.currentTime,
			0.03,
		);
	}
	#start(effect: false | "phase" | "button"): void {
		if (!this.#unlocked) {
			this.#report("blocked");
			return;
		}
		const generation = this.#generation;
		const phaseGeneration = this.#phaseGeneration;
		try {
			if (!this.#context) {
				const context = this.createContext();
				this.#context = context;
				this.#music = context.createGain();
				this.#effects = context.createGain();
				this.#music.connect(context.destination);
				this.#effects.connect(context.destination);
				this.#setVolumes();
			}
			const context = this.#context;
			// Do not await a browser's possibly pending autoplay promise.
			if (context.state !== "running") {
				this.#report("blocked");
				void context
					.resume()
					.then(() => {
						if (generation === this.#generation && this.#options?.active) {
							this.#begin(
								effect === "phase" && phaseGeneration !== this.#phaseGeneration
									? false
									: effect,
							);
						} else if (
							context === this.#context &&
							!this.#wantsMusic() &&
							!this.#wantsEffects()
						)
							this.#pause();
					})
					.catch(() => {
						if (generation === this.#generation) this.#report("blocked");
					});
			} else this.#begin(effect);
		} catch {
			this.close();
			this.#report("unavailable");
		}
	}
	#begin(effect: false | "phase" | "button"): void {
		const context = this.#context;
		if (!context || !this.#options?.active || context.state !== "running")
			return;
		if (
			effect === "button" &&
			this.#wantsEffects() &&
			context.currentTime - this.#lastButtonAt >= 0.06
		) {
			this.#lastButtonAt = context.currentTime;
			this.#click(context.currentTime + 0.005);
		}
		if (effect === "phase" && this.#wantsEffects()) {
			const notes = this.#options.phase === "day" ? [72, 79] : [69, 64];
			for (const [i, note] of notes.entries())
				this.#note(note, context.currentTime + 0.02 + i * 0.3, 0.75, false);
		}
		if (this.#wantsMusic() && this.#timer === undefined) {
			this.#nextBeat = context.currentTime + 0.05;
			this.#schedule();
			this.#timer = setInterval(() => this.#schedule(), 125);
		}
		this.#report("playing");
	}
	#schedule(): void {
		const context = this.#context;
		if (context?.state !== "running" || !this.#wantsMusic()) return;
		if (this.#nextBeat < context.currentTime)
			this.#nextBeat = context.currentTime + 0.05;
		while (this.#nextBeat < context.currentTime + 0.2) {
			const score = this.#options?.phase === "day" ? dayNotes : nightNotes;
			for (const note of score[this.#beat % score.length])
				this.#note(note, this.#nextBeat, 2.8, true);
			this.#beat++;
			this.#nextBeat += 2;
		}
	}
	#click(at: number): void {
		const context = this.#context;
		if (!context || !this.#effects || this.#voices.size >= 6) return;
		const duration = 0.025;
		if (!this.#clickBuffer) {
			const buffer = context.createBuffer(
				1,
				Math.ceil(context.sampleRate * duration),
				context.sampleRate,
			);
			const samples = buffer.getChannelData(0);
			// Repeatable broadband impulse, with low frequencies attenuated so it
			// sounds like a dry switch rather than a pitched instrument.
			let seed = 17;
			let previous = 0;
			for (let i = 0; i < samples.length; i++) {
				seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
				const noise = (seed / 0x100000000) * 2 - 1;
				samples[i] = (noise - previous) * 0.5;
				previous = noise;
			}
			this.#clickBuffer = buffer;
		}
		const source = context.createBufferSource();
		source.buffer = this.#clickBuffer;
		const envelope = context.createGain();
		envelope.gain.setValueAtTime(0, at);
		envelope.gain.linearRampToValueAtTime(0.3, at + 0.0005);
		envelope.gain.exponentialRampToValueAtTime(0.0001, at + duration);
		source.connect(envelope);
		envelope.connect(this.#effects);
		const voice = { source, envelope, music: false };
		this.#voices.add(voice);
		source.onended = () => this.#release(voice);
		source.start(at);
		source.stop(at + duration);
	}
	#note(note: number, at: number, duration: number, music: boolean): void {
		const context = this.#context;
		const bus = music ? this.#music : this.#effects;
		if (!context || !bus || this.#voices.size >= 6) return;
		const oscillator = context.createOscillator();
		const envelope = context.createGain();
		oscillator.type =
			music && this.#options?.phase === "night" ? "triangle" : "sine";
		oscillator.frequency.value = frequency(note);
		envelope.gain.setValueAtTime(0, at);
		envelope.gain.linearRampToValueAtTime(
			music ? 0.1 : 0.15,
			at + (music ? 0.45 : 0.012),
		);
		envelope.gain.exponentialRampToValueAtTime(0.0001, at + duration);
		oscillator.connect(envelope);
		envelope.connect(bus);
		const voice = { source: oscillator, envelope, music };
		this.#voices.add(voice);
		oscillator.onended = () => this.#release(voice);
		oscillator.start(at);
		oscillator.stop(at + duration + 0.02);
	}
	#release(voice: Voice): void {
		voice.source.onended = null;
		voice.source.disconnect();
		voice.envelope.disconnect();
		this.#voices.delete(voice);
	}
	#stopMusic(): void {
		clearInterval(this.#timer);
		this.#timer = undefined;
		for (const voice of this.#voices)
			if (voice.music) {
				voice.source.stop();
				this.#release(voice);
			}
	}
	#pause(): void {
		this.#generation++;
		this.#stopMusic();
		for (const voice of this.#voices) {
			voice.source.stop();
			this.#release(voice);
		}
		const context = this.#context;
		if (context?.state === "running")
			void context
				.suspend()
				.then(() => {
					if (
						context === this.#context &&
						(this.#wantsMusic() || this.#wantsEffects())
					)
						this.#start(false);
				})
				.catch(() => {});
		this.#report("off");
	}
}
