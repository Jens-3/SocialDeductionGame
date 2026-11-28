import { type Ref, useImperativeHandle, useRef, useState } from "react";
import type { ScenarioEditorSection } from "../application/scenarioEditor";
import {
	decodeRoleUnicodeSymbol,
	encodeRoleUnicodeSymbol,
	MAX_ABILITY_TARGET_COUNT,
} from "../application/scenarioPresentation";
import { sanitizeText } from "../shared/textSanitizer";
import { ColorField } from "./ColorField";
import { createGuiTranslator } from "./i18n/translate";
import { ModalDialog } from "./ModalDialog";
import { RoleSymbolPicker } from "./RoleSymbolPicker";

export type ScenarioObjectValues = {
	name: string;
	displayName: string | null;
	color: string | null;
	teamId: string;
	teamOrder: number;
	firstNightOrder: number | null;
	otherNightOrder: number | null;
	isUnique: boolean;
	unicodeEscaped: string | null;
	killsSomeone: boolean;
	killTargetCount?: number;
	resurrectTargetCount?: number;
	resurrectSomeone: boolean;
	applyStatusEffect: string[];
	defaultDuration: number;
	targetCount: number;
};

export type ScenarioObjectFormHandle = {
	apply: () => boolean;
};

export function ScenarioObjectForm({
	controllerRef,
	applyButtonRef,
	language,
	section,
	item,
	teams,
	statuses,
	onSubmit,
	onDelete,
	onClose,
	onCancel,
}: {
	controllerRef: Ref<ScenarioObjectFormHandle>;
	applyButtonRef?: Ref<HTMLButtonElement>;
	language: string;
	section: ScenarioEditorSection;
	item: {
		id: string;
		name: string;
		displayName: string;
		localizedName: string;
		color?: string;
		teamId?: string;
		teamOrder?: number;
		firstNightOrder?: number;
		otherNightOrder?: number;
		isUnique?: boolean;
		unicodeEscaped?: string;
		killsSomeone?: boolean;
		killTargetCount?: number;
		resurrectTargetCount?: number;
		resurrectSomeone?: boolean;
		applyStatusEffect?: string[];
		defaultDuration?: number;
		targetCount?: number;
	};
	teams: Array<{ id: string; name: string }>;
	statuses: Array<{ id: string; name: string }>;
	onSubmit: (values: ScenarioObjectValues) => boolean;
	onDelete: () => void;
	onClose: () => void;
	onCancel?: () => void;
}) {
	const t = createGuiTranslator(language);
	const [name, setName] = useState(item.name);
	const [displayName, setDisplayName] = useState(item.localizedName);
	const [color, setColor] = useState(item.color);
	const [teamId, setTeamId] = useState(item.teamId ?? teams[0]?.id ?? "");
	const [teamOrder, setTeamOrder] = useState(item.teamOrder ?? 0);
	const [firstNightOrder, setFirstNightOrder] = useState(
		item.firstNightOrder?.toString() ?? "",
	);
	const [otherNightOrder, setOtherNightOrder] = useState(
		item.otherNightOrder?.toString() ?? "",
	);
	const [isUnique, setIsUnique] = useState(item.isUnique ?? false);
	const [unicodeEscaped, setUnicodeEscaped] = useState(
		item.unicodeEscaped ?? "",
	);
	const [killsSomeone, setKillsSomeone] = useState(item.killsSomeone ?? false);
	const [resurrectSomeone, setResurrectSomeone] = useState(
		item.resurrectSomeone ?? false,
	);
	const [applyStatusEffect, setApplyStatusEffect] = useState(
		() => new Set(item.applyStatusEffect ?? []),
	);
	const [defaultDuration, setDefaultDuration] = useState(
		item.defaultDuration ?? 1,
	);
	const [targetCount, setTargetCount] = useState(String(item.targetCount ?? 1));
	const [killTargetCount, setKillTargetCount] = useState(
		String(item.killTargetCount ?? 1),
	);
	const [resurrectTargetCount, setResurrectTargetCount] = useState(
		String(item.resurrectTargetCount ?? 1),
	);
	const [deleteConfirmation, setDeleteConfirmation] = useState(false);
	const formRef = useRef<HTMLFormElement>(null);
	const unicodePreview = decodeRoleUnicodeSymbol(unicodeEscaped);
	const optionalOrder = (value: string): number | null =>
		value.trim() ? Number(value) : null;
	const values = (): ScenarioObjectValues => ({
		name,
		displayName: displayName.trim() ? displayName : null,
		color: color ?? null,
		teamId,
		teamOrder,
		firstNightOrder: optionalOrder(firstNightOrder),
		otherNightOrder: optionalOrder(otherNightOrder),
		isUnique,
		unicodeEscaped: unicodeEscaped.trim() ? unicodeEscaped : null,
		killsSomeone,
		resurrectSomeone,
		applyStatusEffect: [...applyStatusEffect],
		defaultDuration,
		targetCount: Number(targetCount),
		killTargetCount: Number(killTargetCount),
		resurrectTargetCount: Number(resurrectTargetCount),
	});
	const [initialValues] = useState(() => JSON.stringify(values()));
	const apply = (): boolean => {
		if (formRef.current && !formRef.current.reportValidity()) return false;
		const nextValues = values();
		return JSON.stringify(nextValues) === initialValues || onSubmit(nextValues);
	};
	useImperativeHandle(controllerRef, () => ({ apply }));
	const countField = (
		label: string,
		value: string,
		onChange: (value: string) => void,
	) => (
		<label>
			{label}
			<input
				type="number"
				required
				min="0"
				max={MAX_ABILITY_TARGET_COUNT}
				step="1"
				value={value}
				onChange={(event) => onChange(event.target.value)}
			/>
		</label>
	);
	return (
		<form
			ref={formRef}
			className="scenario-object-form"
			onSubmit={(event) => {
				event.preventDefault();
				apply();
			}}
		>
			<header className="scenario-object-form__header">
				<h2>{t("scenarioEditor.editDetails")}</h2>
				<button
					type="button"
					data-testid="scenario-object-close"
					className="sheet-close-button"
					aria-label={t("scenarioEditor.closeDetails")}
					onClick={onClose}
				>
					<svg
						aria-hidden="true"
						focusable="false"
						width="20"
						height="20"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
					>
						<path d="M6 6 18 18M18 6 6 18" />
					</svg>
				</button>
			</header>
			<label>
				{t("common.name")}
				<input
					dir="auto"
					required
					data-testid="scenario-object-name"
					value={name}
					onChange={(event) => setName(sanitizeText(event.target.value))}
				/>
			</label>
			<label>
				{t("scenarioEditor.displayName", { language })}
				<input
					dir="auto"
					value={displayName}
					onChange={(event) => setDisplayName(sanitizeText(event.target.value))}
				/>
			</label>
			{section === "teams" ? (
				<label>
					{t("scenarioEditor.teamOrder")}
					<input
						type="number"
						value={teamOrder}
						onChange={(event) => setTeamOrder(Number(event.target.value))}
					/>
				</label>
			) : null}
			{section === "statuses" ? (
				<>
					{countField(
						t("scenarioEditor.targetCount"),
						targetCount,
						setTargetCount,
					)}
					<label>
						{t("scenarioEditor.defaultDuration")}
						<input
							type="number"
							min="0"
							step="1"
							value={defaultDuration}
							onChange={(event) =>
								setDefaultDuration(Number(event.target.value))
							}
						/>
					</label>
				</>
			) : null}
			{section === "roles" ? (
				<>
					<label>
						{t("scenarioEditor.team")}
						<select
							value={teamId}
							onChange={(event) => setTeamId(event.target.value)}
						>
							{teams.map((team) => (
								<option key={team.id} value={team.id}>
									{team.name}
								</option>
							))}
						</select>
					</label>
					<label>
						{t("scenarioEditor.firstNightOrder")}
						<input
							type="number"
							min="1"
							step="1"
							value={firstNightOrder}
							onChange={(event) =>
								setFirstNightOrder(sanitizeText(event.target.value))
							}
						/>
					</label>
					<label>
						{t("scenarioEditor.otherNightOrder")}
						<input
							type="number"
							min="1"
							step="1"
							value={otherNightOrder}
							onChange={(event) =>
								setOtherNightOrder(sanitizeText(event.target.value))
							}
						/>
					</label>
					<label className="scenario-checkbox-field">
						<input
							type="checkbox"
							checked={isUnique}
							onChange={(event) => setIsUnique(event.target.checked)}
						/>
						{t("scenarioEditor.unique")}
					</label>
					<fieldset className="scenario-role-abilities">
						<legend>{t("scenarioEditor.activeAbilities")}</legend>
						<label className="scenario-checkbox-field">
							<input
								type="checkbox"
								checked={killsSomeone}
								onChange={(event) => setKillsSomeone(event.target.checked)}
							/>
							{t("scenarioEditor.canKill")}
						</label>
						{killsSomeone
							? countField(
									t("scenarioEditor.killTargetCount"),
									killTargetCount,
									setKillTargetCount,
								)
							: null}
						<label className="scenario-checkbox-field">
							<input
								type="checkbox"
								checked={resurrectSomeone}
								onChange={(event) => setResurrectSomeone(event.target.checked)}
							/>
							{t("scenarioEditor.canResurrect")}
						</label>
						{resurrectSomeone
							? countField(
									t("scenarioEditor.resurrectTargetCount"),
									resurrectTargetCount,
									setResurrectTargetCount,
								)
							: null}
					</fieldset>
					<fieldset className="scenario-role-statuses">
						<legend>{t("scenarioEditor.canApplyStatuses")}</legend>
						{statuses.length > 0 ? (
							statuses.map((status) => (
								<label key={status.id} className="scenario-checkbox-field">
									<input
										type="checkbox"
										checked={applyStatusEffect.has(status.id)}
										onChange={(event) =>
											setApplyStatusEffect((current) => {
												const next = new Set(current);
												if (event.target.checked) next.add(status.id);
												else next.delete(status.id);
												return next;
											})
										}
									/>
									{status.name}
								</label>
							))
						) : (
							<small>{t("scenarioEditor.noStatuses")}</small>
						)}
					</fieldset>
					<label>
						{t("scenarioEditor.unicodeSymbol")}
						<span className="unicode-editor-field">
							<input
								dir="auto"
								data-testid="scenario-object-unicode"
								value={unicodeEscaped}
								placeholder="\\u{1F539}"
								onChange={(event) =>
									setUnicodeEscaped(sanitizeText(event.target.value))
								}
							/>
							<output aria-label={t("scenarioEditor.unicodePreview")}>
								{unicodePreview ?? "◇"}
							</output>
						</span>
					</label>
					<RoleSymbolPicker
						language={language}
						onSelect={(emoji) =>
							setUnicodeEscaped(encodeRoleUnicodeSymbol(emoji))
						}
					/>
				</>
			) : null}
			{section !== "statuses" ? (
				<ColorField
					color={color}
					onChange={setColor}
					labels={{
						useColor: t("scenarioEditor.useColor"),
						editColor: t("scenarioEditor.editColor"),
						pickerTitle: t("scenarioEditor.colorPickerTitle"),
						colorCode: t("scenarioEditor.colorCode"),
						preview: t("scenarioEditor.colorPreview"),
						close: t("common.close"),
						ok: t("common.ok"),
						cancel: t("common.cancel"),
					}}
				/>
			) : null}
			<div
				className={`scenario-object-form__actions${onCancel ? " scenario-object-form__actions--three" : ""}`}
			>
				<button
					ref={applyButtonRef}
					type="submit"
					data-testid="scenario-object-apply"
				>
					{t("scenarioEditor.apply")}
				</button>
				{onCancel ? (
					<button type="button" onClick={onCancel}>
						{t("common.cancel")}
					</button>
				) : null}
				<button
					type="button"
					className="danger-action"
					onClick={() => setDeleteConfirmation(true)}
				>
					{t("common.delete")}
				</button>
			</div>
			{deleteConfirmation ? (
				<ModalDialog
					open
					onClose={() => setDeleteConfirmation(false)}
					className="scenario-delete-confirmation"
					role="alertdialog"
					labelledBy="scenario-delete-title"
				>
					<strong id="scenario-delete-title">
						{t("scenarioEditor.deleteQuestion", { name: item.displayName })}
					</strong>
					<div>
						<button
							type="button"
							data-modal-initial-focus
							onClick={() => setDeleteConfirmation(false)}
						>
							{t("common.cancel")}
						</button>
						<button
							type="button"
							data-testid="scenario-object-delete-confirm"
							className="danger-action"
							onClick={onDelete}
						>
							{t("common.deletePermanently")}
						</button>
					</div>
				</ModalDialog>
			) : null}
		</form>
	);
}
