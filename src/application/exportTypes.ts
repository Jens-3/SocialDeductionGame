import type { CancelledOperation } from "../shared/cancelledOperation";
import type { ApplicationExpectedFailure } from "./applicationDecision";

export type ExportDecision = "overwrite" | "chooseAnotherTarget" | "cancel";

export type ExportCompletion =
	| { status: "exported" }
	| { status: "downloadRequested" }
	| CancelledOperation;

export type ApplicationExportResult =
	| ExportCompletion
	| (ApplicationExpectedFailure<ExportDecision> & {
			problem: ApplicationExpectedFailure<ExportDecision>["problem"] & {
				reason: "targetExists";
				availableActions: readonly [
					"overwrite",
					"chooseAnotherTarget",
					"cancel",
				];
			};
			continuation: "restart";
	  });
