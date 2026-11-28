// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useGameSaveWorkflow } from "../src/gui/useGameSaveWorkflow";
import { ObjectSaveInterruptedError } from "../src/persistence/objectSaveInterruptedError";

afterEach(cleanup);

it.each(["overwrite", "keepBoth", "cancel"] as const)(
	"returns the regular-save dialog ID with decision %s through the common callback",
	async (decision) => {
		const onContinueStorageCommand = vi.fn(() => Promise.resolve());
		const { result } = renderHook(() =>
			useGameSaveWorkflow({
				language: "de",
				closeMenu: vi.fn(),
				onSave: () =>
					Promise.reject(
						new ObjectSaveInterruptedError(
							"occupied",
							"storage-generated-id",
							"targetExists",
						),
					),
				onContinueStorageCommand,
			}),
		);
		await act(async () => {
			await result.current.saveGame();
		});
		expect(result.current.isSaveRecoveryOpen).toBe(true);
		await act(async () => {
			await result.current.resolveStorageCollision(decision);
		});
		expect(onContinueStorageCommand).toHaveBeenCalledExactlyOnceWith(
			"storage-generated-id",
			decision,
		);
		expect(result.current.isSaveRecoveryOpen).toBe(false);
	},
);
