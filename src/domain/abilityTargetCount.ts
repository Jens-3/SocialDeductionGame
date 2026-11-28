import { domainFailure } from "./domainFailure";

export const MAX_ABILITY_TARGET_COUNT = 99;

/** Missing counts in older definitions retain the original single-target behavior. */
export function validateAbilityTargetCount(value: number | undefined): number {
	if (value === undefined) return 1;
	if (
		!Number.isSafeInteger(value) ||
		value < 0 ||
		value > MAX_ABILITY_TARGET_COUNT
	)
		throw domainFailure(
			"validate",
			"invalidObject",
			true,
			"Die Anzahl Ziele muss eine ganze Zahl zwischen 0 und 99 sein.",
		);
	return value;
}

export function repairAbilityTargetCount(value: unknown): number {
	return typeof value === "number" &&
		Number.isSafeInteger(value) &&
		value >= 0 &&
		value <= MAX_ABILITY_TARGET_COUNT
		? value
		: 1;
}
