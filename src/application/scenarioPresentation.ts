export { MAX_ABILITY_TARGET_COUNT } from "../domain/abilityTargetCount";

import { getDisplayName } from "../domain/localizedNames";
import { decodeUnicodeEscaped } from "../domain/models";
import { encodeUnicodeSymbol } from "../domain/unicodeSymbol";
import { isObjectSerializationError } from "../persistence/objectPersistenceError";

export function getScenarioDisplayName(
	value: { name: string; names?: Record<string, string> },
	language: string,
): string {
	return getDisplayName(value, language);
}

export function decodeRoleUnicodeSymbol(value: string): string | undefined {
	return decodeUnicodeEscaped(value);
}

export function encodeRoleUnicodeSymbol(value: string): string {
	return encodeUnicodeSymbol(value) ?? "";
}

export function getObjectSerializationErrorDetails(
	error: unknown,
): string | undefined {
	return isObjectSerializationError(error) ? error.details : undefined;
}
