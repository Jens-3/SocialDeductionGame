// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { BrowserDataFileStorage } from "../src/storage/browserDataFileStorage";

afterEach(() => {
	vi.useRealTimers();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});
describe("PWA file export", () => {
	it("writes the selected file before closing its writable stream", async () => {
		const operations: string[] = [];
		const write = vi.fn((data: ArrayBuffer) => {
			operations.push("write");
			expect(new Uint8Array(data)).toEqual(new Uint8Array([1, 2, 3]));
			return Promise.resolve();
		});
		const close = vi.fn(() => {
			operations.push("close");
			return Promise.resolve();
		});
		const picker = vi.fn(() =>
			Promise.resolve({
				createWritable: () => Promise.resolve({ write, close }),
			}),
		);
		vi.stubGlobal("window", { showSaveFilePicker: picker });
		await new BrowserDataFileStorage().writeExternal(
			new Uint8Array([1, 2, 3]),
			{ suggestedFileName: "game.json", description: "Spielstand" },
		);
		expect(picker).toHaveBeenCalledWith({
			suggestedName: "game.json",
			types: [
				{
					description: "Spielstand",
					accept: { "application/json": [".json"] },
				},
			],
		});
		expect(operations).toEqual(["write", "close"]);
	});

	it("treats cancelling the save dialog as cancellation", async () => {
		vi.stubGlobal("window", {
			showSaveFilePicker: () =>
				Promise.reject(new DOMException("Cancelled", "AbortError")),
		});
		await expect(
			new BrowserDataFileStorage().writeExternal(new Uint8Array([1]), {
				suggestedFileName: "game.json",
			}),
		).resolves.toEqual({ status: "cancelled" });
	});

	it.each(["picker", "create", "write", "close"])(
		"reports an export error during %s instead of reporting success",
		async (stage) => {
			const error = new DOMException(
				"Storage quota exceeded",
				"QuotaExceededError",
			);
			const write = vi.fn(() =>
				stage === "write" ? Promise.reject(error) : Promise.resolve(),
			);
			const close = vi.fn(() =>
				stage === "close" ? Promise.reject(error) : Promise.resolve(),
			);
			const createWritable = vi.fn(() =>
				stage === "create"
					? Promise.reject(error)
					: Promise.resolve({ write, close }),
			);
			const picker = vi.fn(() =>
				stage === "picker"
					? Promise.reject(error)
					: Promise.resolve({ createWritable }),
			);
			vi.stubGlobal("window", { showSaveFilePicker: picker });
			await expect(
				new BrowserDataFileStorage().writeExternal(new Uint8Array([1]), {
					suggestedFileName: "game.json",
				}),
			).rejects.toMatchObject({
				failure: { operation: "export", reason: "diskFull" },
			});
			if (stage === "picker" || stage === "create")
				expect(write).not.toHaveBeenCalled();
			if (stage !== "close") expect(close).not.toHaveBeenCalled();
		},
	);

	it("starts a JSON download when Safari has no save picker", async () => {
		vi.useFakeTimers();
		const createObjectURL = vi.fn(() => "blob:export");
		const revokeObjectURL = vi.fn();
		vi.stubGlobal("URL", { createObjectURL, revokeObjectURL });
		const click = vi
			.spyOn(HTMLAnchorElement.prototype, "click")
			.mockImplementation(function (this: HTMLAnchorElement) {
				expect(this.download).toBe("game.json");
				expect(this.href).toBe("blob:export");
				expect(this.isConnected).toBe(true);
			});
		await expect(
			new BrowserDataFileStorage().writeExternal(new Uint8Array([1]), {
				suggestedFileName: "game.json",
			}),
		).resolves.toEqual({ status: "downloadRequested" });
		expect(click).toHaveBeenCalledOnce();
		expect(document.querySelector("a")).toBeNull();
		expect(revokeObjectURL).not.toHaveBeenCalled();
		vi.advanceTimersByTime(60_000);
		expect(revokeObjectURL).toHaveBeenCalledWith("blob:export");
	});
});
