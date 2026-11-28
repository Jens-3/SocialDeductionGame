import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import type {
	EditorOptionGroup,
	GameShownRoleEditorItem,
} from "../application/gameScreenPresentation";
import { sanitizeText } from "../shared/textSanitizer";
import {
	SHOWN_ROLE_LONG_PRESS_MS,
	SHOWN_ROLE_POINTER_MOVE_THRESHOLD_PX,
} from "./gameScreenLayout";
import { createGuiTranslator } from "./i18n/translate";
import { ModalDialog } from "./ModalDialog";

export function ManualSeatInput({
	label,
	seatNumber,
	seatCount,
	onCommit,
}: {
	label: string;
	seatNumber: number;
	seatCount: number;
	onCommit: (seatNumber: number) => boolean;
}) {
	const [draft, setDraft] = useState(String(seatNumber));
	const skipBlurCommitRef = useRef(false);

	const reset = () => setDraft(String(seatNumber));
	const commit = () => {
		const targetSeat = Number(draft);
		if (
			draft.trim() === "" ||
			!Number.isInteger(targetSeat) ||
			targetSeat < 1 ||
			targetSeat > seatCount ||
			!onCommit(targetSeat)
		) {
			reset();
			return;
		}
		setDraft(String(targetSeat));
	};

	return (
		<label className="player-editor__field">
			<span>{label}</span>
			<input
				type="number"
				min={1}
				max={seatCount}
				value={draft}
				onFocus={(event) => event.currentTarget.select()}
				onChange={(event) => setDraft(event.target.value)}
				onBlur={() => {
					if (skipBlurCommitRef.current) {
						skipBlurCommitRef.current = false;
						return;
					}
					commit();
				}}
				onKeyDown={(event) => {
					if (event.key === "Enter") {
						event.preventDefault();
						commit();
					}
					if (event.key === "Escape") {
						event.preventDefault();
						skipBlurCommitRef.current = true;
						reset();
						event.currentTarget.blur();
					}
				}}
			/>
		</label>
	);
}

export function ShownRoleEditor({
	language,
	roles,
	addOptionGroups,
	reduceMotion,
	onLongPress,
	onMove,
	onChange,
	onDelete,
	onAdd,
}: {
	language: string;
	roles: GameShownRoleEditorItem[];
	addOptionGroups: EditorOptionGroup[];
	reduceMotion: boolean;
	onLongPress: () => void;
	onMove: (fromIndex: number, toInsertionIndex: number) => boolean;
	onChange: (index: number, roleId: string) => boolean;
	onDelete: (index: number) => void;
	onAdd: (roleId: string) => void;
}) {
	const t = createGuiTranslator(language);
	const [selectedIndex, setSelectedIndex] = useState<number>();
	const [dragVisual, setDragVisual] = useState<{
		roleId: string;
		offsetX: number;
		offsetY: number;
		returning: boolean;
	}>();
	const [activeInsertionIndex, setActiveInsertionIndex] = useState<number>();
	const pointerRef = useRef<
		| {
				pointerId: number;
				index: number;
				startX: number;
				startY: number;
				longPressTimer: number;
				dragging: boolean;
				dragMoved: boolean;
				cancelledClick: boolean;
		  }
		| undefined
	>(undefined);
	const rowElementsRef = useRef(new Map<string, HTMLLIElement>());
	const roleButtonElementsRef = useRef(new Map<string, HTMLButtonElement>());
	const previousPositionsRef = useRef<Map<string, DOMRect> | undefined>(
		undefined,
	);
	const suppressClickRef = useRef(false);
	const roleOrder = roles.map((role) => role.value).join("\u0000");

	useEffect(
		() => () => {
			const pointer = pointerRef.current;
			if (pointer) window.clearTimeout(pointer.longPressTimer);
		},
		[],
	);

	const capturePositions = () => {
		previousPositionsRef.current = new Map(
			[...rowElementsRef.current].map(([roleId, element]) => [
				roleId,
				element.getBoundingClientRect(),
			]),
		);
	};
	useLayoutEffect(() => {
		void roleOrder;
		const previous = previousPositionsRef.current;
		previousPositionsRef.current = undefined;
		if (!previous || reduceMotion) return;
		for (const [roleId, element] of rowElementsRef.current) {
			const oldRect = previous.get(roleId);
			if (!oldRect || typeof element.animate !== "function") continue;
			const newRect = element.getBoundingClientRect();
			const deltaX = oldRect.left - newRect.left;
			const deltaY = oldRect.top - newRect.top;
			if (Math.abs(deltaX) < 0.5 && Math.abs(deltaY) < 0.5) continue;
			element.animate(
				[
					{ transform: `translate(${deltaX}px, ${deltaY}px)` },
					{ transform: "translate(0, 0)" },
				],
				{ duration: 240, easing: "ease" },
			);
		}
	}, [roleOrder, reduceMotion]);

	const findDropInsertionIndex = (clientX: number, clientY: number) => {
		if (!Number.isFinite(clientX) || !Number.isFinite(clientY))
			return undefined;
		const draggedButton = dragVisual
			? roleButtonElementsRef.current.get(dragVisual.roleId)
			: undefined;
		const previousPointerEvents = draggedButton?.style.pointerEvents;
		if (draggedButton) draggedButton.style.pointerEvents = "none";
		try {
			const element = document.elementFromPoint(clientX, clientY);
			const insertionTarget = element?.closest<HTMLElement>(
				"[data-shown-role-insertion-index]",
			);
			if (insertionTarget) {
				const insertionIndex = Number(
					insertionTarget.dataset.shownRoleInsertionIndex,
				);
				return Number.isInteger(insertionIndex) ? insertionIndex : undefined;
			}
			const row = element?.closest<HTMLElement>("[data-shown-role-index]");
			if (!row) return undefined;
			const rowIndex = Number(row.dataset.shownRoleIndex);
			if (!Number.isInteger(rowIndex)) return undefined;
			const rect = row.getBoundingClientRect();
			return clientY < rect.top + rect.height / 2 ? rowIndex : rowIndex + 1;
		} finally {
			if (draggedButton)
				draggedButton.style.pointerEvents = previousPointerEvents ?? "";
		}
	};
	const returnDraggedRole = () => {
		setActiveInsertionIndex(undefined);
		setDragVisual((current) =>
			!current || reduceMotion
				? undefined
				: { ...current, offsetX: 0, offsetY: 0, returning: true },
		);
	};
	const suppressNextClick = () => {
		suppressClickRef.current = true;
		window.setTimeout(() => {
			suppressClickRef.current = false;
		}, 0);
	};
	const moveWithArrow = (index: number, direction: -1 | 1) => {
		capturePositions();
		const insertionIndex = direction < 0 ? index - 1 : index + 2;
		if (!onMove(index, insertionIndex))
			previousPositionsRef.current = undefined;
	};
	const selectedRole =
		selectedIndex === undefined ? undefined : roles[selectedIndex];

	return (
		<section className="player-shown-role-editor">
			<h3>{t("game.role.shown")}</h3>
			{roles.length > 0 ? (
				<ul
					className={`roles-for-showing-list player-shown-role-list${dragVisual ? " player-shown-role-list--dragging" : ""}`}
				>
					{roles.map((role, index) => {
						const activeDrag =
							dragVisual?.roleId === role.value ? dragVisual : undefined;
						return (
							<Fragment key={role.value}>
								<li
									aria-hidden="true"
									className={`shown-role-insertion-target${activeInsertionIndex === index ? " shown-role-insertion-target--active" : ""}`}
									data-shown-role-insertion-index={index}
								/>
								<li
									className="roles-for-showing-list__item"
									data-shown-role-index={index}
									ref={(element) => {
										if (element)
											rowElementsRef.current.set(role.value, element);
										else rowElementsRef.current.delete(role.value);
									}}
								>
									<button
										type="button"
										className={`shown-role-button interactive-surface${roles.length > 1 ? " shown-role-button--draggable" : ""}${activeDrag ? (activeDrag.returning ? " shown-role-button--drag-returning" : " shown-role-button--dragging") : ""}`}
										ref={(element) => {
											if (element)
												roleButtonElementsRef.current.set(role.value, element);
											else roleButtonElementsRef.current.delete(role.value);
										}}
										style={{
											transform: activeDrag
												? `translate(${activeDrag.offsetX}px, ${activeDrag.offsetY}px)`
												: undefined,
										}}
										onClick={() => {
											if (suppressClickRef.current) {
												suppressClickRef.current = false;
												return;
											}
											setSelectedIndex(index);
										}}
										onPointerDown={(event) => {
											if (roles.length < 2) return;
											const button = event.currentTarget;
											const pointer = {
												pointerId: event.pointerId,
												index,
												startX: event.clientX,
												startY: event.clientY,
												longPressTimer: 0,
												dragging: false,
												dragMoved: false,
												cancelledClick: false,
											};
											pointer.longPressTimer = window.setTimeout(() => {
												if (pointerRef.current !== pointer) return;
												pointer.dragging = true;
												pointer.cancelledClick = true;
												setDragVisual({
													roleId: role.value,
													offsetX: 0,
													offsetY: 0,
													returning: false,
												});
												button.setPointerCapture(event.pointerId);
												onLongPress();
											}, SHOWN_ROLE_LONG_PRESS_MS);
											pointerRef.current = pointer;
										}}
										onPointerMove={(event) => {
											const pointer = pointerRef.current;
											if (!pointer || pointer.pointerId !== event.pointerId)
												return;
											const distance = Math.hypot(
												event.clientX - pointer.startX,
												event.clientY - pointer.startY,
											);
											if (!pointer.dragging) {
												if (distance >= SHOWN_ROLE_POINTER_MOVE_THRESHOLD_PX) {
													window.clearTimeout(pointer.longPressTimer);
													pointer.cancelledClick = true;
												}
												return;
											}
											event.preventDefault();
											if (distance >= SHOWN_ROLE_POINTER_MOVE_THRESHOLD_PX) {
												pointer.dragMoved = true;
												setDragVisual({
													roleId: role.value,
													offsetX: event.clientX - pointer.startX,
													offsetY: event.clientY - pointer.startY,
													returning: false,
												});
												setActiveInsertionIndex(
													findDropInsertionIndex(event.clientX, event.clientY),
												);
											}
										}}
										onPointerUp={(event) => {
											const pointer = pointerRef.current;
											if (!pointer || pointer.pointerId !== event.pointerId)
												return;
											window.clearTimeout(pointer.longPressTimer);
											pointerRef.current = undefined;
											if (!pointer.dragging) {
												if (pointer.cancelledClick) suppressNextClick();
												return;
											}
											suppressNextClick();
											if (!pointer.dragMoved) {
												setDragVisual(undefined);
												setActiveInsertionIndex(undefined);
												return;
											}
											const insertionIndex = findDropInsertionIndex(
												event.clientX,
												event.clientY,
											);
											if (insertionIndex === undefined) {
												returnDraggedRole();
												return;
											}
											if (
												insertionIndex === pointer.index ||
												insertionIndex === pointer.index + 1
											) {
												returnDraggedRole();
												return;
											}
											capturePositions();
											if (onMove(pointer.index, insertionIndex)) {
												setDragVisual(undefined);
												setActiveInsertionIndex(undefined);
											} else {
												previousPositionsRef.current = undefined;
												returnDraggedRole();
											}
										}}
										onPointerCancel={() => {
											const pointer = pointerRef.current;
											if (!pointer) return;
											window.clearTimeout(pointer.longPressTimer);
											pointerRef.current = undefined;
											if (pointer.dragging) returnDraggedRole();
										}}
										onTouchMove={(event) => {
											if (pointerRef.current?.dragging) event.preventDefault();
										}}
										onTransitionEnd={(event) => {
											if (
												event.propertyName === "transform" &&
												activeDrag?.returning
											)
												setDragVisual(undefined);
										}}
									>
										{role.label}
									</button>
									{roles.length > 1 ? (
										<div className="shown-role-move-actions">
											<button
												type="button"
												className="icon-button"
												aria-label={`${t("common.back")}: ${role.label}`}
												disabled={index === 0}
												onClick={() => moveWithArrow(index, -1)}
											>
												<span aria-hidden="true">↑</span>
											</button>
											<button
												type="button"
												className="icon-button"
												aria-label={`${t("common.next")}: ${role.label}`}
												disabled={index === roles.length - 1}
												onClick={() => moveWithArrow(index, 1)}
											>
												<span aria-hidden="true">↓</span>
											</button>
										</div>
									) : null}
									<button
										type="button"
										className="danger-action"
										aria-label={t("rolesForShowing.removeRole", {
											name: role.label,
										})}
										onClick={() => onDelete(index)}
									>
										<span aria-hidden="true">🗑</span>
									</button>
								</li>
							</Fragment>
						);
					})}
					<li
						aria-hidden="true"
						className={`shown-role-insertion-target${activeInsertionIndex === roles.length ? " shown-role-insertion-target--active" : ""}`}
						data-shown-role-insertion-index={roles.length}
					/>
				</ul>
			) : null}
			<label className="player-editor__field">
				<span>{t("common.select")}</span>
				<select
					value=""
					onChange={(event) => {
						if (event.target.value) onAdd(event.target.value);
					}}
				>
					<option value="">{t("common.select")}</option>
					<RoleOptionGroups groups={addOptionGroups} language={language} />
				</select>
			</label>
			{selectedRole && selectedIndex !== undefined ? (
				<ModalDialog
					open
					onClose={() => setSelectedIndex(undefined)}
					className="action-sheet shown-role-selection"
					labelledBy="shown-role-selection-title"
				>
					<header>
						<h2 id="shown-role-selection-title">{t("game.role.shown")}</h2>
						<button
							type="button"
							className="sheet-close-button"
							onClick={() => setSelectedIndex(undefined)}
							aria-label={t("common.close")}
						>
							×
						</button>
					</header>
					<div className="shown-role-selection__options">
						{selectedRole.optionGroups.flatMap((group) =>
							group.options.map((option) => (
								<button
									type="button"
									key={option.value}
									className={
										option.value === selectedRole.value
											? "prominent-button-active"
											: undefined
									}
									onClick={() => {
										if (onChange(selectedIndex, option.value))
											setSelectedIndex(undefined);
									}}
								>
									{option.label}
								</button>
							)),
						)}
					</div>
				</ModalDialog>
			) : null}
		</section>
	);
}

function RoleOptionGroups({
	groups,
	language,
}: {
	groups: EditorOptionGroup[];
	language: string;
}) {
	const t = createGuiTranslator(language);
	return groups.map((group, index) => (
		<optgroup
			label={
				group.kind === "unassigned"
					? t("game.rolesWithoutTeam")
					: (group.label ?? t("game.team"))
			}
			key={`${group.kind}-${group.label ?? index}`}
		>
			{group.options.map((option) => (
				<option value={option.value} key={option.value}>
					{option.label}
				</option>
			))}
		</optgroup>
	));
}

export function StatusEditorDialog({
	language,
	status,
	statusOptions,
	onClose,
	onSave,
	onDelete,
}: {
	language: string;
	status:
		| {
				statusId: string;
				fromNight: number;
				untilNight: number | null;
				note: string;
		  }
		| undefined;
	statusOptions: { value: string; label: string }[];
	onClose: () => void;
	onSave: (changes: {
		statusId: string;
		fromNight: number;
		untilNight: number | null;
		note?: string;
	}) => void;
	onDelete: () => void;
}) {
	const t = createGuiTranslator(language);
	const [draft, setDraft] = useState(status);
	if (!draft) return null;
	return (
		<ModalDialog
			open
			onClose={onClose}
			className="action-sheet"
			labelledBy="status-editor-title"
		>
			<form
				className="status-edit-sheet"
				onSubmit={(event) => {
					event.preventDefault();
					onSave(draft);
				}}
			>
				<header>
					<h2 id="status-editor-title">{t("game.statusEditor.title")}</h2>
					<button
						type="button"
						className="sheet-close-button"
						aria-label={t("common.close")}
						onClick={onClose}
					>
						×
					</button>
				</header>
				<label className="player-editor__field">
					<span>{t("game.statusEditor.status")}</span>
					<select
						data-modal-initial-focus
						value={draft.statusId}
						onChange={(event) =>
							setDraft({ ...draft, statusId: event.target.value })
						}
					>
						{statusOptions.map((option) => (
							<option value={option.value} key={option.value}>
								{option.label}
							</option>
						))}
					</select>
				</label>
				<label className="player-editor__field">
					<span>{t("game.statusEditor.fromNight")}</span>
					<input
						type="number"
						value={draft.fromNight}
						onChange={(event) =>
							setDraft({ ...draft, fromNight: Number(event.target.value) })
						}
					/>
				</label>
				<label className="player-editor__field">
					<span>{t("game.statusEditor.untilNight")}</span>
					<input
						type="number"
						value={draft.untilNight ?? ""}
						onChange={(event) =>
							setDraft({
								...draft,
								untilNight:
									event.target.value === "" ? null : Number(event.target.value),
							})
						}
					/>
				</label>
				<label className="player-editor__field">
					<span>{t("game.statusEditor.note")}</span>
					<input
						dir="auto"
						value={draft.note}
						onChange={(event) =>
							setDraft({ ...draft, note: sanitizeText(event.target.value) })
						}
					/>
				</label>
				<div className="exit-dialog-actions centered-dialog-actions status-edit-sheet__actions">
					<button type="submit">{t("common.save")}</button>
					<button type="button" onClick={onClose}>
						{t("common.cancel")}
					</button>
					<button type="button" className="danger-action" onClick={onDelete}>
						{t("common.delete")}
					</button>
				</div>
			</form>
		</ModalDialog>
	);
}

export function EditableNameField({
	language,
	name,
	onSave,
}: {
	language: string;
	name: string;
	onSave: (name: string) => void;
}) {
	const t = createGuiTranslator(language);
	const [draft, setDraft] = useState(name);
	return (
		<label className="player-editor__field">
			<span>{t("game.playerName")}</span>
			<input
				dir="auto"
				value={draft}
				onChange={(event) => setDraft(sanitizeText(event.target.value))}
				onBlur={() => draft !== name && onSave(draft)}
				onKeyDown={(event) => {
					if (event.key === "Enter") event.currentTarget.blur();
				}}
			/>
		</label>
	);
}
