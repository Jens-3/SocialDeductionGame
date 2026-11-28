// @vitest-environment jsdom
import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { defaultAppSettings } from "../src/application/appSettings";
import { SettingsService } from "../src/application/settingsService";
import { App } from "../src/gui/App";
import type { GameAudioOptions } from "../src/gui/gameAudio";
import { useGameAudio } from "../src/gui/useGameAudio";

const engine = vi.hoisted(() => ({
	subscribe: vi.fn(() => () => {}),
	configure: vi.fn(),
	activate: vi.fn(),
	pressButton: vi.fn<(allowStart?: boolean) => boolean>(() => true),
	close: vi.fn(),
}));
vi.mock("../src/gui/gameAudio", () => ({
	GameAudio: class {
		subscribe = engine.subscribe;
		configure = engine.configure;
		activate = engine.activate;
		pressButton = engine.pressButton;
		close = engine.close;
	},
}));
const options: GameAudioOptions = {
	gameId: "menu",
	phase: "setup",
	active: true,
	musicEnabled: false,
	effectsEnabled: true,
	musicVolume: 0,
	effectsVolume: 0.4,
};
function Screen({ onAction }: { onAction?: () => void }) {
	useGameAudio(options);
	return (
		<div>
			<button type="button" onClick={onAction}>
				<span>Action</span>
			</button>
			<button type="button" disabled>
				Disabled
			</button>
			<button type="button" aria-disabled="true">
				Unavailable
			</button>
			<div inert>
				<button type="button">Inert</button>
			</div>
			<input aria-label="Text" />
		</div>
	);
}
afterEach(() => {
	cleanup();
	vi.clearAllMocks();
});

it("plays on pointerdown before button activation and keeps keyboard clicks audible", () => {
	const onAction = vi.fn();
	const view = render(<Screen onAction={onAction} />);
	const label = view.getByText("Action");
	const button = view.getByRole("button", { name: "Action" });
	fireEvent.pointerDown(label, {
		isPrimary: true,
		button: 0,
		pointerType: "mouse",
	});
	expect(engine.pressButton).toHaveBeenCalledExactlyOnceWith(true);
	expect(onAction).not.toHaveBeenCalled();
	fireEvent.click(label, { detail: 1 });
	expect(engine.pressButton).toHaveBeenCalledTimes(1);
	expect(onAction).toHaveBeenCalledOnce();
	fireEvent.keyDown(button, { key: "Enter" });
	expect(engine.pressButton).toHaveBeenCalledTimes(1);
	fireEvent.click(button, { detail: 0 });
	expect(engine.pressButton).toHaveBeenCalledTimes(2);
});

it("plays early on warm touch and uses the click if audio needs to be unlocked", () => {
	const view = render(<Screen />);
	const button = view.getByRole("button", { name: "Action" });
	const touch = { isPrimary: true, button: 0, pointerType: "touch" };
	engine.pressButton.mockReturnValueOnce(false);
	fireEvent.pointerDown(button, touch);
	expect(engine.pressButton).toHaveBeenCalledExactlyOnceWith(false);
	fireEvent.click(button, { detail: 1 });
	expect(engine.pressButton).toHaveBeenLastCalledWith();
	fireEvent.pointerDown(button, touch);
	expect(engine.pressButton).toHaveBeenLastCalledWith(false);
	fireEvent.click(button, { detail: 1 });
	expect(engine.pressButton).toHaveBeenCalledTimes(3);
});

it("ignores disabled/inert controls and text input and removes its listener on unmount", () => {
	const view = render(<Screen />);
	for (const control of [
		view.getByText("Disabled"),
		view.getByText("Unavailable"),
		view.getByText("Inert"),
		view.getByLabelText("Text"),
	]) {
		fireEvent.pointerDown(control, {
			isPrimary: true,
			button: 0,
			pointerType: "mouse",
		});
		fireEvent.click(control);
	}
	expect(engine.pressButton).not.toHaveBeenCalled();
	view.unmount();
	const button = document.createElement("button");
	document.body.append(button);
	fireEvent.pointerDown(button, {
		isPrimary: true,
		button: 0,
		pointerType: "mouse",
	});
	fireEvent.click(button);
	button.remove();
	expect(engine.pressButton).not.toHaveBeenCalled();
	expect(engine.close).toHaveBeenCalledOnce();
});

it("passes both changed volume settings to audio after closing Settings", async () => {
	const settings = {
		...defaultAppSettings,
		language: "en",
		musicEnabled: true,
		effectsEnabled: true,
	};
	const service = new SettingsService({
		load: () => Promise.resolve(settings),
		save: () => Promise.resolve(),
	});
	await service.load();
	const view = render(
		<App initialSettings={settings} settingsService={service} />,
	);
	fireEvent.click(view.getByTestId("home-settings"));
	fireEvent.input(view.getByTestId("settings-music-volume"), {
		target: { value: "37" },
	});
	fireEvent.input(view.getByTestId("settings-effects-volume"), {
		target: { value: "22" },
	});
	fireEvent.click(view.getByTestId("settings-back"));
	await waitFor(() =>
		expect(engine.configure).toHaveBeenLastCalledWith(
			expect.objectContaining({ musicVolume: 0.37, effectsVolume: 0.22 }),
		),
	);
});
