import {
	type FocusEvent,
	Fragment,
	useEffect,
	useId,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import {
	createEmptySeatEditorModel,
	createGameSeatColorLayers,
	createGameSeatEditorModel,
	createGameSeatLabels,
	createGameSeatPresentation,
	createGameTimePresentation,
	createNightAbilityTargets,
	createNightListPresentation,
	createRoleRevealPresentation,
	EMPTY_SEAT_PLAYER_ID,
	SEAT_SYMBOLS,
} from "../application/gameScreenPresentation";
import type {
	ChangeShownRoleCommand,
	LoadedGameDocument,
	MoveSeatCommand,
	MoveShownRoleCommand,
	PlayerAbilityAction,
	PlayerActionResult,
	PlayerDraft,
	SavePlayerCommand,
} from "../application/gameUseCases";
import { createPlayerOverview } from "../application/playerOverview";
import type { ResolvedTheme } from "../application/ports/systemThemePort";
import { useBackHandler } from "./backNavigation";
import { Day365Fireworks } from "./Day365Fireworks";
import { GameLogScreen } from "./GameLogScreen";
import { GameMenu } from "./GameMenu";
import { NightList } from "./GameNightList";
import { GamePlayerDetails } from "./GamePlayerDetails";
import { StatusEditorDialog } from "./GamePlayerEditors";
import { PlayerOverviewTable } from "./GamePlayerOverview";
import { GameSaveDialogs } from "./GameSaveDialogs";
import {
	clampSeatPan,
	clampSeatZoom,
	INITIAL_NORTH_ANGLE,
	MAX_SEAT_ZOOM,
	MIN_SEAT_ZOOM,
	moveVisualToSeat,
	NORTH_MARKER_RADIUS_PERCENT,
	NORTH_ROTATION_STEP,
	normalizeNorthAngle,
	revealSeatPan,
	SEAT_DRAG_RETURN_FALLBACK_MS,
	SEAT_PAN_STEP,
	SEAT_ZOOM_STEP,
	type SeatDragVisual,
	selectSeatTextColor,
	touchDistance,
} from "./gameScreenLayout";
import { gameTimePresentationText, readGameTime } from "./gameScreenText";
import { createGuiTranslator } from "./i18n/translate";
import { ModalDialog } from "./ModalDialog";
import { RoleRevealScreen } from "./RoleRevealScreen";
import { SeatCircleControls } from "./SeatCircleControls";
import type { useGameAudio } from "./useGameAudio";
import { useGameSaveWorkflow } from "./useGameSaveWorkflow";

const gamePhaseIcons = { setup: "📋", day: "☀️", night: "🌙" };

export function GameScreen({
	game,
	active = true,
	onBack,
	onMoveSeat,
	onMoveShownRole,
	onChangeShownRole,
	onShownRoleLongPress = () => {},
	onSavePlayer,
	onDeleteEmptySeat,
	onDeletePlayer,
	onDeleteLogEntry = () => false,
	onClearLog = () => false,
	onUsePlayerAbility = () => ({ changed: false, logEntry: null }),
	onAdvanceTime,
	onRewindTime,
	isDirty = false,
	onSave,
	onContinueStorageCommand,
	onSuggestSaveAsName,
	onSaveAs,
	onSuggestTemplateName,
	onSaveAsTemplate,
	onExit,
	onSaveAndExit,
	onManageGameEntities,
	onRandomizeRoles,
	onShufflePlayers = () => false,
	onEditRolesForShowing,
	onOpenSettings,
	seatBoardBackgroundSource,
	theme = "dark",
	reduceMotion = false,
	hideExpiredStatuses = false,
	initialSeatOrderUnlocked = false,
	seatCircleFirstSeatAtTop = true,
	seatCircleClockwise = true,
	showRoleSymbols = false,
	language = "de",
	audio = { status: "off", startAudio: () => {} },
}: {
	game: LoadedGameDocument;
	active?: boolean;
	onBack: () => void;
	onMoveSeat: (command: MoveSeatCommand) => boolean;
	onMoveShownRole: (command: MoveShownRoleCommand) => boolean;
	onChangeShownRole: (command: ChangeShownRoleCommand) => boolean;
	onShownRoleLongPress?: () => void;
	onSavePlayer: (command: SavePlayerCommand) => boolean;
	onDeleteEmptySeat: (seatNumber: number) => boolean;
	onDeletePlayer: (seatNumber: number) => boolean;
	onDeleteLogEntry?: (logEntryId: string) => boolean;
	onClearLog?: () => boolean;
	onUsePlayerAbility?: (
		actorPlayerId: string,
		targetPlayerId: string,
		action: PlayerAbilityAction,
		statusId?: string,
	) => PlayerActionResult;
	onAdvanceTime: () => void;
	onRewindTime: () => void;
	isDirty?: boolean;
	onSave: () => Promise<void>;
	onContinueStorageCommand?: (
		commandId: string,
		decision: "retry" | "cancel" | "finishLater" | "overwrite" | "keepBoth",
	) => Promise<void>;

	onSuggestSaveAsName?: () => Promise<string>;
	onSaveAs?: (name: string) => Promise<void>;
	onSuggestTemplateName?: () => Promise<string>;
	onSaveAsTemplate?: (name: string) => Promise<void>;
	onExit: () => void;
	onSaveAndExit?: () => void;
	onManageGameEntities: () => void;
	onRandomizeRoles: () => void;
	onShufflePlayers?: () => boolean;
	onEditRolesForShowing: () => void;
	onOpenSettings: () => void;
	seatBoardBackgroundSource?: string;
	theme?: ResolvedTheme;
	reduceMotion?: boolean;
	hideExpiredStatuses?: boolean;
	initialSeatOrderUnlocked?: boolean;
	seatCircleFirstSeatAtTop?: boolean;
	seatCircleClockwise?: boolean;
	showRoleSymbols?: boolean;
	language?: string;
	audio?: ReturnType<typeof useGameAudio>;
}) {
	const t = createGuiTranslator(language);
	const seatDescriptionPrefixId = useId();
	const seatBoardId = useId();
	const seats = useMemo(
		() =>
			createGameSeatPresentation(game.document, language, {
				hideExpiredStatuses,
			}),
		[game.document, hideExpiredStatuses, language],
	);
	const seatLabels = useMemo(
		() => createGameSeatLabels(game.document, language),
		[game.document, language],
	);
	const seatColorLayers = useMemo(
		() => createGameSeatColorLayers(game.document),
		[game.document],
	);
	const [seatVisuals, setSeatVisuals] = useState(() =>
		seats.map((_, index) => ({ key: `seat-visual-${index}` })),
	);
	const nextSeatVisualKeyRef = useRef(seats.length);
	const seatButtonElementsRef = useRef(new Map<string, HTMLButtonElement>());
	const previousSeatPositionsRef = useRef<Map<string, DOMRect> | undefined>(
		undefined,
	);
	const [selectedSeat, setSelectedSeat] = useState<number>();
	const [isSeatOrderLocked, setIsSeatOrderLocked] = useState(
		() => !initialSeatOrderUnlocked,
	);
	const [northAngle, setNorthAngle] = useState(INITIAL_NORTH_ANGLE);
	const [isNorthMarkerDragging, setIsNorthMarkerDragging] = useState(false);
	const northMarkerPointerRef = useRef<number | undefined>(undefined);
	const [seatDragVisual, setSeatDragVisual] = useState<SeatDragVisual>();
	const pointerDragRef = useRef<
		| {
				pointerId: number;
				seatNumber: number;
				startX: number;
				startY: number;
				moved: boolean;
		  }
		| undefined
	>(undefined);
	const suppressSeatClickRef = useRef(false);
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isGameTitleExpanded, setIsGameTitleExpanded] = useState(false);
	const [isShuffleConfirmationOpen, setIsShuffleConfirmationOpen] =
		useState(false);
	const [isLogOpen, setIsLogOpen] = useState(false);
	const gameMenuButtonRef = useRef<HTMLButtonElement>(null);
	const restoreLogFocusRef = useRef(false);
	const [editingStatusId, setEditingStatusId] = useState<string>();
	const [roleRevealIndex, setRoleRevealIndex] = useState<number>();
	const [isRoleRevealed, setIsRoleRevealed] = useState(false);
	const showRolesButtonRef = useRef<HTMLButtonElement>(null);
	const restoreShowRolesFocusRef = useRef(false);
	const [isNightListOpen, setIsNightListOpen] = useState(false);
	const [isPlayerOverviewOpen, setIsPlayerOverviewOpen] = useState(false);
	const [seatZoom, setSeatZoom] = useState(MIN_SEAT_ZOOM);
	const seatZoomPercent = Math.round(seatZoom * 100);
	const previousSeatZoomPercentRef = useRef(seatZoomPercent);
	const [announcedSeatZoom, setAnnouncedSeatZoom] = useState<number>();
	const announceSeatZoom =
		active && !isMenuOpen && !isLogOpen && !isPlayerOverviewOpen;
	const [seatPan, setSeatPan] = useState({ x: 0, y: 0 });
	const [isSeatPanning, setIsSeatPanning] = useState(false);
	const seatZoomRef = useRef(seatZoom);
	const seatCircleViewportRef = useRef<HTMLDivElement>(null);
	const seatCircleContentRef = useRef<HTMLDivElement>(null);
	const pinchStartRef = useRef<{ distance: number; zoom: number } | undefined>(
		undefined,
	);
	const panStartRef = useRef<
		| {
				pointerId: number;
				clientX: number;
				clientY: number;
				panX: number;
				panY: number;
		  }
		| undefined
	>(undefined);
	const [checkedNightPlayers, setCheckedNightPlayers] = useState<Set<string>>(
		() => new Set(),
	);

	useEffect(() => {
		seatZoomRef.current = seatZoom;
	}, [seatZoom]);
	useEffect(() => {
		const changed = previousSeatZoomPercentRef.current !== seatZoomPercent;
		previousSeatZoomPercentRef.current = seatZoomPercent;
		if (!announceSeatZoom || !changed) {
			setAnnouncedSeatZoom(undefined);
			return;
		}
		setAnnouncedSeatZoom(seatZoomPercent);
		// Remove the text after dispatch so reopening the view cannot repeat it.
		const timer = window.setTimeout(
			() => setAnnouncedSeatZoom(undefined),
			1500,
		);
		return () => window.clearTimeout(timer);
	}, [announceSeatZoom, seatZoomPercent]);

	useLayoutEffect(() => {
		if (roleRevealIndex !== undefined || !restoreShowRolesFocusRef.current)
			return;
		restoreShowRolesFocusRef.current = false;
		showRolesButtonRef.current?.focus();
	}, [roleRevealIndex]);
	useLayoutEffect(() => {
		if (isLogOpen || !restoreLogFocusRef.current) return;
		restoreLogFocusRef.current = false;
		gameMenuButtonRef.current?.focus();
	}, [isLogOpen]);

	const revealFocusedSeatControl = (event: FocusEvent<HTMLButtonElement>) => {
		const viewport = seatCircleViewportRef.current;
		const button = event.currentTarget;
		if (
			!viewport ||
			seatZoom <= MIN_SEAT_ZOOM ||
			!button.matches(":focus-visible")
		)
			return;

		const nextPan = revealSeatPan(
			seatPan,
			seatZoom,
			viewport.getBoundingClientRect(),
			button.getBoundingClientRect(),
		);
		if (nextPan.x !== seatPan.x || nextPan.y !== seatPan.y) setSeatPan(nextPan);
	};

	const updateNorthAngleFromPointer = (clientX: number, clientY: number) => {
		const content = seatCircleContentRef.current;
		if (!content) return;
		const bounds = content.getBoundingClientRect();
		const angle = Math.atan2(
			clientY - (bounds.top + bounds.height / 2),
			clientX - (bounds.left + bounds.width / 2),
		);
		setNorthAngle(normalizeNorthAngle(angle));
	};

	const panSeatViewport = (x: number, y: number) => {
		const viewport = seatCircleViewportRef.current?.getBoundingClientRect();
		if (!viewport) return;
		setSeatPan((pan) =>
			clampSeatPan(
				{
					x: pan.x - x * SEAT_PAN_STEP * viewport.width,
					y: pan.y - y * SEAT_PAN_STEP * viewport.height,
				},
				seatZoom,
				viewport,
			),
		);
	};

	useEffect(() => {
		if (!seatDragVisual?.returning) return;
		const returningKey = seatDragVisual.key;
		const timer = window.setTimeout(() => {
			setSeatDragVisual((current) =>
				current?.returning && current.key === returningKey
					? undefined
					: current,
			);
		}, SEAT_DRAG_RETURN_FALLBACK_MS);
		return () => window.clearTimeout(timer);
	}, [seatDragVisual]);

	useLayoutEffect(() => {
		if (isPlayerOverviewOpen) return;
		const viewport = seatCircleViewportRef.current;
		if (!viewport) return;
		const clampToViewport = () => {
			const rect = viewport.getBoundingClientRect();
			setSeatPan((pan) => {
				const next = clampSeatPan(pan, seatZoom, rect);
				return next.x === pan.x && next.y === pan.y ? pan : next;
			});
		};
		clampToViewport();

		if (typeof ResizeObserver === "undefined") {
			window.addEventListener("resize", clampToViewport);
			return () => window.removeEventListener("resize", clampToViewport);
		}
		const resizeObserver = new ResizeObserver(clampToViewport);
		resizeObserver.observe(viewport);
		return () => resizeObserver.disconnect();
	}, [isPlayerOverviewOpen, seatZoom]);

	useEffect(() => {
		const viewport = seatCircleViewportRef.current;
		if (!viewport || isPlayerOverviewOpen) return;
		const zoomWithWheel = (event: WheelEvent) => {
			if (event.deltaY === 0) return;
			const currentZoom = seatZoomRef.current;
			const nextZoom = clampSeatZoom(
				currentZoom + (event.deltaY < 0 ? 0.1 : -0.1),
			);
			if (nextZoom === currentZoom) return;
			event.preventDefault();
			seatZoomRef.current = nextZoom;
			setSeatZoom(nextZoom);
		};
		const startPinch = (event: TouchEvent) => {
			if (event.touches.length !== 2) return;
			const distance = touchDistance(event.touches);
			if (distance <= 0) return;
			pinchStartRef.current = { distance, zoom: seatZoomRef.current };
		};
		const movePinch = (event: TouchEvent) => {
			const start = pinchStartRef.current;
			if (!start || event.touches.length !== 2) return;
			const nextZoom = clampSeatZoom(
				start.zoom * (touchDistance(event.touches) / start.distance),
			);
			if (nextZoom === seatZoomRef.current) return;
			event.preventDefault();
			seatZoomRef.current = nextZoom;
			setSeatZoom(nextZoom);
		};
		const endPinch = (event: TouchEvent) => {
			if (event.touches.length < 2) pinchStartRef.current = undefined;
		};
		viewport.addEventListener("wheel", zoomWithWheel, { passive: false });
		viewport.addEventListener("touchstart", startPinch, { passive: false });
		viewport.addEventListener("touchmove", movePinch, { passive: false });
		viewport.addEventListener("touchend", endPinch);
		viewport.addEventListener("touchcancel", endPinch);
		return () => {
			viewport.removeEventListener("wheel", zoomWithWheel);
			viewport.removeEventListener("touchstart", startPinch);
			viewport.removeEventListener("touchmove", movePinch);
			viewport.removeEventListener("touchend", endPinch);
			viewport.removeEventListener("touchcancel", endPinch);
		};
	}, [isPlayerOverviewOpen]);
	const [nightActionSelection, setNightActionSelection] = useState<{
		actorId: string;
		targetIds: string[];
		locked: boolean;
	}>();
	const [pendingSeatAction, setPendingSeatAction] = useState<{
		action: "delete" | "add";
		seatNumber: number;
		playerName: string;
	}>();
	const nightTargetSelectionRef = useRef<
		((playerId: string) => void) | undefined
	>(undefined);
	const [isDetailsFullscreen, setIsDetailsFullscreen] = useState(false);
	const saveWorkflow = useGameSaveWorkflow({
		language,
		closeMenu: () => setIsMenuOpen(false),
		onSave,
		onContinueStorageCommand,
		onSuggestSaveAsName,
		onSaveAs,
		onSuggestTemplateName,
		onSaveAsTemplate,
	});
	const { setIsExitDialogOpen } = saveWorkflow;
	const requestExit = () => {
		setIsMenuOpen(false);
		if (isDirty) setIsExitDialogOpen(true);
		else onExit();
	};
	const requestBack = () => {
		if (isDirty) setIsExitDialogOpen(true);
		else onBack();
	};
	const stepBackRoleReveal = () => {
		if (isRoleRevealed) {
			setIsRoleRevealed(false);
			return;
		}
		setRoleRevealIndex((index) =>
			index === undefined || index === 0 ? undefined : index - 1,
		);
	};
	useBackHandler(
		() => {
			if (roleRevealIndex !== undefined) stepBackRoleReveal();
			else if (isLogOpen) setIsLogOpen(false);
			else if (isMenuOpen) setIsMenuOpen(false);
			else if (nightActionSelection) setNightActionSelection(undefined);
			else if (isPlayerOverviewOpen) setIsPlayerOverviewOpen(false);
			else if (isDetailsFullscreen) setIsDetailsFullscreen(false);
			else requestBack();
		},
		active,
		20,
	);
	const editorModel = useMemo(
		() =>
			selectedSeat === undefined
				? undefined
				: createGameSeatEditorModel(game.document, selectedSeat, language, {
						hideExpiredStatuses,
					}),
		[game.document, selectedSeat, language, hideExpiredStatuses],
	);
	const emptySeatEditorModel = useMemo(
		() =>
			selectedSeat === undefined
				? undefined
				: createEmptySeatEditorModel(game.document, selectedSeat, language),
		[game.document, selectedSeat, language],
	);
	const roleReveal = useMemo(
		() =>
			createRoleRevealPresentation(game.document, language, showRoleSymbols),
		[game.document, language, showRoleSymbols],
	);
	const nightList = useMemo(
		() => createNightListPresentation(game.document, language),
		[game.document, language],
	);
	const nightAbilityTargets = useMemo(
		() => createNightAbilityTargets(game.document, language),
		[game.document, language],
	);
	const selectedPlayer = nightAbilityTargets.find(
		(target) => target.seatNumber === selectedSeat,
	);
	const seatSelectionText = selectedPlayer
		? t("game.overview.playerAccessible", {
				name: selectedPlayer.playerName,
				seat: selectedPlayer.seatNumber,
				marker: "",
			})
		: selectedSeat === undefined
			? ""
			: `${t("game.seat", { seat: selectedSeat })}. ${t("game.emptySeat")}`;
	const playerOverview = useMemo(
		() =>
			isPlayerOverviewOpen
				? createPlayerOverview(game.document, {
						language,
						sortOrder: "Sitzplatz",
						deletionFilter: "nur_aktive_personen",
						hideExpiredStatuses,
					})
				: [],
		[game.document, isPlayerOverviewOpen, language, hideExpiredStatuses],
	);
	const timePresentation = useMemo(
		() => createGameTimePresentation(game.document),
		[game.document],
	);
	const phaseText = gameTimePresentationText(timePresentation, t);
	const currentTime = readGameTime(game.document);
	const currentNight = currentTime.currentNight;
	const isSetupPhase =
		currentTime.currentNight === 0 && currentTime.phase === "setup";
	const canShufflePlayers =
		game.document.seatOrder.filter(
			(playerId) => playerId !== EMPTY_SEAT_PLAYER_ID,
		).length >= 2;
	const confirmShufflePlayers = () => {
		if (!onShufflePlayers()) return;
		setSelectedSeat(undefined);
		setIsShuffleConfirmationOpen(false);
	};
	const selectPlayer = (playerId: string, seatNumber: number | null) => {
		if (isNightListOpen && nightTargetSelectionRef.current) {
			nightTargetSelectionRef.current(playerId);
			return;
		}
		if (seatNumber !== null) setSelectedSeat(seatNumber);
	};
	const captureSeatPositions = () => {
		previousSeatPositionsRef.current = new Map(
			[...seatButtonElementsRef.current].map(([key, element]) => [
				key,
				element.getBoundingClientRect(),
			]),
		);
	};
	const returnDraggedSeat = () => {
		setSeatDragVisual((current) => {
			if (
				!current ||
				reduceMotion ||
				(Math.abs(current.offsetX) < 0.5 && Math.abs(current.offsetY) < 0.5)
			)
				return undefined;
			return { ...current, offsetX: 0, offsetY: 0, returning: true };
		});
	};
	const updateDraggedSeatPosition = (
		key: string,
		clientX: number,
		clientY: number,
		startX: number,
		startY: number,
	) => {
		if (
			![clientX, clientY, startX, startY, seatZoomRef.current].every(
				Number.isFinite,
			) ||
			seatZoomRef.current <= 0
		)
			return;
		setSeatDragVisual({
			key,
			offsetX: (clientX - startX) / seatZoomRef.current,
			offsetY: (clientY - startY) / seatZoomRef.current,
			returning: false,
		});
	};
	const findDropTargetSeat = (
		clientX: number,
		clientY: number,
	): number | undefined => {
		if (!Number.isFinite(clientX) || !Number.isFinite(clientY))
			return undefined;
		const draggedElement = seatDragVisual
			? seatButtonElementsRef.current.get(seatDragVisual.key)
			: undefined;
		const previousPointerEvents = draggedElement?.style.pointerEvents;
		if (draggedElement) draggedElement.style.pointerEvents = "none";
		try {
			const target = document
				.elementFromPoint(clientX, clientY)
				?.closest<HTMLElement>("[data-seat-number]");
			if (!target || target === draggedElement) return undefined;
			const seatNumber = Number(target.dataset.seatNumber);
			return Number.isInteger(seatNumber) ? seatNumber : undefined;
		} finally {
			if (draggedElement)
				draggedElement.style.pointerEvents = previousPointerEvents ?? "";
		}
	};
	const moveSeat = (
		movedSeatNumber: number,
		targetSeatNumber: number,
	): boolean => {
		if (
			isSeatOrderLocked ||
			!Number.isInteger(movedSeatNumber) ||
			!Number.isInteger(targetSeatNumber) ||
			movedSeatNumber < 1 ||
			targetSeatNumber < 1 ||
			movedSeatNumber > seatVisuals.length ||
			targetSeatNumber > seatVisuals.length ||
			movedSeatNumber === targetSeatNumber
		)
			return false;
		captureSeatPositions();
		const moved = onMoveSeat({
			fromSeatNumber: movedSeatNumber,
			toSeatNumber: targetSeatNumber,
		});
		if (moved === false) {
			previousSeatPositionsRef.current = undefined;
			return false;
		}
		const selectedVisualKey =
			selectedSeat === undefined
				? undefined
				: seatVisuals[selectedSeat - 1]?.key;
		const nextSeatVisuals = moveVisualToSeat(
			seatVisuals,
			movedSeatNumber,
			targetSeatNumber,
			seats[movedSeatNumber - 1]?.symbol !== SEAT_SYMBOLS.empty &&
				seats[targetSeatNumber - 1]?.symbol === SEAT_SYMBOLS.empty,
		);
		setSeatVisuals(nextSeatVisuals);
		if (selectedVisualKey) {
			const nextSelectedIndex = nextSeatVisuals.findIndex(
				(visual) => visual.key === selectedVisualKey,
			);
			setSelectedSeat(
				nextSelectedIndex < 0 ? undefined : nextSelectedIndex + 1,
			);
		}
		return true;
	};
	const finishSeatDrag = (
		movedSeatNumber: number,
		targetSeatNumber: number,
	) => {
		if (moveSeat(movedSeatNumber, targetSeatNumber))
			setSeatDragVisual(undefined);
		else returnDraggedSeat();
	};
	useLayoutEffect(() => {
		const previous = previousSeatPositionsRef.current;
		previousSeatPositionsRef.current = undefined;
		if (!previous || reduceMotion) return;
		for (const [key, element] of seatButtonElementsRef.current) {
			const oldRect = previous.get(key);
			if (!oldRect || typeof element.animate !== "function") continue;
			const newRect = element.getBoundingClientRect();
			const deltaX = oldRect.left - newRect.left;
			const deltaY = oldRect.top - newRect.top;
			if (Math.abs(deltaX) < 0.5 && Math.abs(deltaY) < 0.5) continue;
			element.animate(
				[
					{
						transform: `translate(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px))`,
					},
					{ transform: "translate(-50%, -50%)" },
				],
				{ duration: 240, easing: "ease" },
			);
		}
	});
	const changeSelectedSeat = (targetSeatNumber: number) => {
		if (
			!editorModel ||
			selectedSeat === undefined ||
			!Number.isInteger(targetSeatNumber) ||
			targetSeatNumber < 1 ||
			targetSeatNumber > seatVisuals.length
		)
			return false;
		if (targetSeatNumber === selectedSeat) return true;
		captureSeatPositions();
		const saved = onSavePlayer({
			originalPlayerId: editorModel.originalPlayerId,
			player: editorModel.player,
			seatNumber: targetSeatNumber,
		});
		if (saved === false) {
			previousSeatPositionsRef.current = undefined;
			return false;
		}
		setSeatVisuals((current) =>
			moveVisualToSeat(
				current,
				selectedSeat,
				targetSeatNumber,
				seats[selectedSeat - 1]?.symbol !== SEAT_SYMBOLS.empty &&
					seats[targetSeatNumber - 1]?.symbol === SEAT_SYMBOLS.empty,
			),
		);
		setSelectedSeat(targetSeatNumber);
		return true;
	};
	const deleteSeat = (seatNumber: number) => {
		const deleted =
			seats[seatNumber - 1]?.symbol === SEAT_SYMBOLS.empty
				? onDeleteEmptySeat(seatNumber)
				: onDeletePlayer(seatNumber);
		if (!deleted) return false;
		captureSeatPositions();
		setSeatVisuals((current) =>
			current.filter((_, index) => index !== seatNumber - 1),
		);
		setSelectedSeat(undefined);
		return true;
	};
	const addPlayerAfterSeat = (seatNumber: number) => {
		const playerNumber = Object.keys(game.document.playersById).length + 1;
		captureSeatPositions();
		const saved = onSavePlayer({
			originalPlayerId: null,
			player: {
				id: "",
				name: `Player ${playerNumber}`,
				lifeState: "alive",
				roles: {
					actualRoleId: null,
					shownRoleIds: [],
					nightRoleId: null,
				},
				statuses: [],
			},
			seatNumber: seatNumber + 1,
		});
		if (saved === false) {
			previousSeatPositionsRef.current = undefined;
			return false;
		}
		setSeatVisuals((current) => {
			const next = [...current];
			next.splice(seatNumber, 0, {
				key: `seat-visual-${nextSeatVisualKeyRef.current++}`,
			});
			return next;
		});
		return true;
	};
	const requestSeatAction = (action: "delete" | "add", seatNumber: number) => {
		const playerId = game.document.seatOrder[seatNumber - 1];
		setPendingSeatAction({
			action,
			seatNumber,
			playerName: game.document.playersById[playerId]?.name ?? "–",
		});
	};
	const confirmSeatAction = () => {
		if (!pendingSeatAction) return;
		if (
			pendingSeatAction.action === "delete" &&
			!deleteSeat(pendingSeatAction.seatNumber)
		)
			return;
		if (
			pendingSeatAction.action === "add" &&
			!addPlayerAfterSeat(pendingSeatAction.seatNumber)
		)
			return;
		setPendingSeatAction(undefined);
	};

	if (roleRevealIndex !== undefined && roleReveal) {
		const step = roleReveal.steps[roleRevealIndex];
		if (step) {
			return (
				<RoleRevealScreen
					key={roleRevealIndex}
					language={language}
					step={step}
					isRevealed={isRoleRevealed}
					onToggle={() => setIsRoleRevealed((revealed) => !revealed)}
					onBack={stepBackRoleReveal}
					onNext={() => {
						setIsRoleRevealed(false);
						setRoleRevealIndex((index) =>
							index === undefined || index >= roleReveal.steps.length - 1
								? undefined
								: index + 1,
						);
					}}
				/>
			);
		}
	}

	if (isLogOpen) {
		return (
			<GameLogScreen
				entries={game.document.log}
				language={language}
				onBack={() => setIsLogOpen(false)}
				onDeleteEntry={onDeleteLogEntry}
				onClear={onClearLog}
			/>
		);
	}

	return (
		<main
			id="current-game-screen"
			className="app-shell game-shell"
			aria-label={`${t("game.currentGame")} · ${game.displayName}`}
			aria-describedby="current-game-phase"
			tabIndex={-1}
		>
			<Day365Fireworks
				gameId={game.id}
				currentNight={currentTime.currentNight}
				phase={currentTime.phase}
				active={active}
				reduceMotion={reduceMotion}
			/>
			<section
				className={`game-screen${isDetailsFullscreen ? " game-screen--details-fullscreen" : ""}`}
			>
				<header
					className={`screen-header game-header${isGameTitleExpanded ? " game-header--title-expanded" : ""}`}
				>
					<button
						data-testid="game-back"
						type="button"
						className="icon-button"
						onClick={requestBack}
						aria-label={t("common.back")}
					>
						<span className="navigation-back-icon" aria-hidden="true">
							‹
						</span>
					</button>
					<button
						type="button"
						className="icon-button interactive-surface game-header__title-toggle"
						aria-label={t("game.currentGame")}
						aria-expanded={isGameTitleExpanded}
						aria-controls="game-header-title"
						onClick={() => setIsGameTitleExpanded((expanded) => !expanded)}
					>
						<span aria-hidden="true">{isGameTitleExpanded ? "⌃" : "⌄"}</span>
					</button>
					<div id="game-header-title">
						<p className="eyebrow">{t("game.currentGame")}</p>
						<h1>
							<bdi>{game.displayName}</bdi>
						</h1>
					</div>
					<div className="game-header__actions">
						{!isPlayerOverviewOpen ? (
							<button
								type="button"
								className="icon-button interactive-surface"
								aria-label={
									isSeatOrderLocked
										? t("game.unlockSeatOrder")
										: t("game.lockSeatOrder")
								}
								aria-pressed={!isSeatOrderLocked}
								onClick={() => setIsSeatOrderLocked((locked) => !locked)}
							>
								<span aria-hidden="true">
									{isSeatOrderLocked ? "🔏" : "🔓"}
								</span>
							</button>
						) : null}
						<button
							id="game-menu-open"
							ref={gameMenuButtonRef}
							data-testid="game-menu-open"
							type="button"
							className="icon-button interactive-surface"
							aria-label={t("game.menu.open")}
							onClick={() => setIsMenuOpen(true)}
						>
							<span aria-hidden="true">⋯</span>
						</button>
					</div>
				</header>

				<div className="seat-board-toolbar">
					<span id="current-game-phase" className="game-time-badge">
						<span aria-hidden="true">
							{gamePhaseIcons[timePresentation.phase]}
						</span>{" "}
						{phaseText}
					</span>
					<button
						type="button"
						className="game-overview-toggle interactive-surface"
						aria-controls={seatBoardId}
						onClick={() => setIsPlayerOverviewOpen((open) => !open)}
					>
						{t(
							isPlayerOverviewOpen
								? "game.showSeatCircle"
								: "game.showPlayerOverview",
						)}
					</button>
					{!isPlayerOverviewOpen && (
						<fieldset className="seat-zoom-controls">
							<legend className="visually-hidden">
								{t("game.zoomControls")}
							</legend>
							<button
								type="button"
								className="interactive-surface"
								aria-label={t("game.zoomOut")}
								aria-controls="seat-circle-content"
								disabled={seatZoom <= MIN_SEAT_ZOOM}
								onClick={() =>
									setSeatZoom((zoom) => clampSeatZoom(zoom - SEAT_ZOOM_STEP))
								}
							>
								<span aria-hidden="true">−</span>
							</button>
							<span className="seat-zoom-value">
								<span aria-hidden="true">{seatZoomPercent} %</span>
								<span className="visually-hidden">
									{t("game.zoomLevel", { percent: seatZoomPercent })}
								</span>
							</span>
							<span className="visually-hidden" role="status">
								{announceSeatZoom && announcedSeatZoom !== undefined
									? t("game.zoomLevel", { percent: announcedSeatZoom })
									: null}
							</span>
							<button
								type="button"
								className="interactive-surface"
								aria-label={t("game.zoomIn")}
								aria-controls="seat-circle-content"
								disabled={seatZoom >= MAX_SEAT_ZOOM}
								onClick={() =>
									setSeatZoom((zoom) => clampSeatZoom(zoom + SEAT_ZOOM_STEP))
								}
							>
								<span aria-hidden="true">+</span>
							</button>
						</fieldset>
					)}
				</div>
				<fieldset id={seatBoardId} className="seat-board">
					<legend className="visually-hidden">
						{t(isPlayerOverviewOpen ? "game.playerOverview" : "game.seatOrder")}
					</legend>
					{isPlayerOverviewOpen ? (
						<PlayerOverviewTable
							language={language}
							entries={playerOverview}
							selectedSeat={selectedSeat}
							nightSelection={
								isNightListOpen ? nightActionSelection : undefined
							}
							onSelectPlayer={selectPlayer}
						/>
					) : (
						<div
							ref={seatCircleViewportRef}
							className={`seat-circle-viewport${seatZoom > MIN_SEAT_ZOOM ? " seat-circle-viewport--zoomed" : ""}`}
							style={{
								touchAction: seatZoom > MIN_SEAT_ZOOM ? "none" : "pan-y",
							}}
							onPointerDown={(event) => {
								if (
									seatZoom <= MIN_SEAT_ZOOM ||
									(event.target instanceof Element &&
										event.target.closest("button, .seat-north-marker"))
								)
									return;
								panStartRef.current = {
									pointerId: event.pointerId,
									clientX: event.clientX,
									clientY: event.clientY,
									panX: seatPan.x,
									panY: seatPan.y,
								};
								event.currentTarget.setPointerCapture(event.pointerId);
								setIsSeatPanning(true);
							}}
							onPointerMove={(event) => {
								const start = panStartRef.current;
								if (!start || start.pointerId !== event.pointerId) return;
								const rect = event.currentTarget.getBoundingClientRect();
								setSeatPan(
									clampSeatPan(
										{
											x: start.panX + event.clientX - start.clientX,
											y: start.panY + event.clientY - start.clientY,
										},
										seatZoom,
										rect,
									),
								);
							}}
							onPointerUp={(event) => {
								if (panStartRef.current?.pointerId !== event.pointerId) return;
								panStartRef.current = undefined;
								setIsSeatPanning(false);
							}}
							onPointerCancel={() => {
								panStartRef.current = undefined;
								setIsSeatPanning(false);
							}}
						>
							<div
								ref={seatCircleContentRef}
								id="seat-circle-content"
								className={`seat-circle-content${seatBoardBackgroundSource ? " seat-circle-content--with-background" : ""}${reduceMotion || isSeatPanning ? " seat-circle-content--reduce-motion" : ""}`}
								style={{
									transform: `translate(${seatPan.x}px, ${seatPan.y}px) scale(${seatZoom})`,
									backgroundImage: seatBoardBackgroundSource
										? `url("${seatBoardBackgroundSource.replaceAll('"', "%22")}")`
										: undefined,
								}}
							>
								{isNorthMarkerDragging ? (
									<div
										aria-hidden="true"
										className="seat-north-guide-line"
										style={{ transform: `rotate(${northAngle}rad)` }}
									/>
								) : null}
								{seatVisuals.map((visual, index) => {
									const topSeatIndex = seatCircleFirstSeatAtTop
										? 0
										: seatVisuals.length - 1;
									const direction = seatCircleClockwise ? 1 : -1;
									const angle =
										northAngle +
										(direction * (index - topSeatIndex) * Math.PI * 2) /
											seatVisuals.length;
									const left = 50 + Math.cos(angle) * 40;
									const top = 50 + Math.sin(angle) * 40;
									const seatNumber = index + 1;
									const seat = seats[index];
									const seatDescriptionId = `${seatDescriptionPrefixId}-${visual.key}`;
									const colors = seatColorLayers[index];
									const orderedColors = [
										colors?.teamColor,
										colors?.roleColor,
										colors?.playerColor,
									];
									const seatTextColor = selectSeatTextColor(
										orderedColors,
										theme,
									);
									const colorBackground = [
										colors?.playerColor,
										colors?.roleColor,
										colors?.teamColor,
									]
										.filter((color): color is string => color !== undefined)
										.map((color) => `linear-gradient(#${color}66, #${color}66)`)
										.join(", ");
									const seatTarget = nightAbilityTargets.find(
										(target) => target.seatNumber === seatNumber,
									);
									const isNightSource =
										isNightListOpen &&
										seatTarget?.playerId === nightActionSelection?.actorId;
									const isNightTarget =
										isNightListOpen &&
										seatTarget?.playerId !== undefined &&
										(nightActionSelection?.targetIds.includes(
											seatTarget.playerId,
										) ??
											false);
									const nightMarkerClass =
										isNightSource && isNightTarget
											? " seat-button--night-self-target"
											: `${isNightSource ? " seat-button--night-source" : ""}${isNightTarget ? " seat-button--night-target" : ""}`;
									const nightMarkerText =
										isNightSource && isNightTarget
											? `✦◎ ${t("game.sourceAndTarget")}`
											: isNightSource
												? `✦ ${t("game.source")}`
												: isNightTarget
													? `◎ ${t("game.target")}`
													: undefined;
									const marker =
										isNightSource && isNightTarget
											? t("game.sourceAndTargetSuffix")
											: isNightSource
												? t("game.sourceSuffix")
												: isNightTarget
													? t("game.targetSuffix")
													: "";
									const seatDescription = seatTarget
										? [
												t(
													seatTarget.isDead
														? "game.life.dead"
														: "game.life.alive",
												),
												seat?.hasRole ? seat.roleName : t("game.noRole"),
												seat?.visibleStatuses.length
													? `${t("game.statuses")} – ${seat.visibleStatuses.join(", ")}`
													: undefined,
												seat?.shownRoles
													? t("game.overview.shownRole", {
															role:
																seat.shownRoles.join(", ") || t("game.noRole"),
														})
													: undefined,
											]
												.filter(Boolean)
												.join(". ")
										: t("game.emptySeat");
									const activeDrag =
										seatDragVisual?.key === visual.key
											? seatDragVisual
											: undefined;
									return (
										<Fragment key={visual.key}>
											<button
												type="button"
												ref={(element) => {
													if (element)
														seatButtonElementsRef.current.set(
															visual.key,
															element,
														);
													else seatButtonElementsRef.current.delete(visual.key);
												}}
												className={`seat-button interactive-surface${isSeatOrderLocked ? "" : " seat-button--draggable"}${nightMarkerClass}${nightActionSelection?.locked && (isNightSource || isNightTarget) ? " seat-button--night-locked" : ""}${activeDrag ? (activeDrag.returning ? " seat-button--drag-returning" : " seat-button--dragging") : ""}`}
												aria-label={
													seatTarget
														? t("game.overview.playerAccessible", {
																name: seatTarget.playerName,
																seat: seatNumber,
																marker,
															})
														: t("game.seatAccessible", {
																seat: seatNumber,
																marker,
															})
												}
												aria-describedby={seatDescriptionId}
												aria-pressed={selectedSeat === seatNumber}
												data-seat-number={seatNumber}
												data-night-marker={nightMarkerText}
												draggable={false}
												onFocus={revealFocusedSeatControl}
												style={{
													left: `${left}%`,
													top: `${top}%`,
													backgroundImage: colorBackground || undefined,
													color: seatTextColor,
													transform: activeDrag
														? `translate(calc(-50% + ${activeDrag.offsetX}px), calc(-50% + ${activeDrag.offsetY}px))`
														: undefined,
												}}
												onClick={() => {
													if (suppressSeatClickRef.current) {
														suppressSeatClickRef.current = false;
														return;
													}
													if (seatTarget) {
														selectPlayer(seatTarget.playerId, seatNumber);
														return;
													}
													setSelectedSeat(seatNumber);
												}}
												onPointerDown={(event) => {
													if (isSeatOrderLocked) return;
													pointerDragRef.current = {
														pointerId: event.pointerId,
														seatNumber,
														startX: event.clientX,
														startY: event.clientY,
														moved: false,
													};
													setSeatDragVisual({
														key: visual.key,
														offsetX: 0,
														offsetY: 0,
														returning: false,
													});
													event.currentTarget.setPointerCapture(
														event.pointerId,
													);
												}}
												onPointerMove={(event) => {
													const drag = pointerDragRef.current;
													if (!drag || drag.pointerId !== event.pointerId)
														return;
													if (
														Math.hypot(
															event.clientX - drag.startX,
															event.clientY - drag.startY,
														) >= 6
													)
														drag.moved = true;
													if (drag.moved)
														updateDraggedSeatPosition(
															visual.key,
															event.clientX,
															event.clientY,
															drag.startX,
															drag.startY,
														);
												}}
												onPointerUp={(event) => {
													const drag = pointerDragRef.current;
													if (!drag || drag.pointerId !== event.pointerId)
														return;
													pointerDragRef.current = undefined;
													if (!drag.moved) {
														setSeatDragVisual(undefined);
														return;
													}
													suppressSeatClickRef.current = true;
													window.setTimeout(() => {
														suppressSeatClickRef.current = false;
													}, 0);
													finishSeatDrag(
														drag.seatNumber,
														findDropTargetSeat(event.clientX, event.clientY) ??
															Number.NaN,
													);
												}}
												onPointerCancel={() => {
													pointerDragRef.current = undefined;
													returnDraggedSeat();
												}}
												onTransitionEnd={(event) => {
													if (
														event.propertyName === "transform" &&
														seatDragVisual?.key === visual.key &&
														seatDragVisual.returning
													)
														setSeatDragVisual(undefined);
												}}
											>
												{seatLabels[index] ? (
													<span
														className="seat-player-label"
														dir="auto"
														aria-hidden="true"
													>
														{seatLabels[index]}
													</span>
												) : null}
												<span className="seat-symbol" aria-hidden="true">
													{seat?.symbol}
												</span>
												<small>{seatNumber}</small>
											</button>
											<span id={seatDescriptionId} hidden>
												{seatDescription}
											</span>
											{isSetupPhase ? (
												<>
													<button
														type="button"
														className="setup-seat-action setup-seat-action--delete danger-action"
														onFocus={revealFocusedSeatControl}
														aria-label={t("game.deleteSeat", {
															seat: seatNumber,
														})}
														style={{ left: `${left}%`, top: `${top}%` }}
														onClick={() =>
															requestSeatAction("delete", seatNumber)
														}
													>
														<span aria-hidden="true">🗑</span>
													</button>
													<button
														type="button"
														className="setup-seat-action setup-seat-action--add icon-button interactive-surface"
														onFocus={revealFocusedSeatControl}
														aria-label={t("game.addPlayerAfterSeat", {
															seat: seatNumber,
														})}
														style={{ left: `${left}%`, top: `${top}%` }}
														onClick={() => requestSeatAction("add", seatNumber)}
													>
														<span aria-hidden="true">+</span>
													</button>
												</>
											) : null}
										</Fragment>
									);
								})}
								<span
									className={`seat-north-marker${isSeatOrderLocked ? " seat-north-marker--locked" : ""}${isNorthMarkerDragging ? " seat-north-marker--dragging" : ""}`}
									aria-hidden="true"
									style={{
										left: `${50 + Math.cos(northAngle) * NORTH_MARKER_RADIUS_PERCENT}%`,
										top: `${50 + Math.sin(northAngle) * NORTH_MARKER_RADIUS_PERCENT}%`,
										transform: `translate(-50%, -50%) rotate(${northAngle + Math.PI / 2}rad)`,
									}}
									onPointerDown={(event) => {
										if (isSeatOrderLocked) return;
										northMarkerPointerRef.current = event.pointerId;
										event.currentTarget.setPointerCapture(event.pointerId);
										setIsNorthMarkerDragging(true);
										updateNorthAngleFromPointer(event.clientX, event.clientY);
									}}
									onPointerMove={(event) => {
										if (northMarkerPointerRef.current !== event.pointerId)
											return;
										updateNorthAngleFromPointer(event.clientX, event.clientY);
									}}
									onPointerUp={(event) => {
										if (northMarkerPointerRef.current !== event.pointerId)
											return;
										updateNorthAngleFromPointer(event.clientX, event.clientY);
										northMarkerPointerRef.current = undefined;
										setIsNorthMarkerDragging(false);
									}}
									onPointerCancel={() => {
										northMarkerPointerRef.current = undefined;
										setIsNorthMarkerDragging(false);
									}}
								>
									▲
								</span>
							</div>
						</div>
					)}
				</fieldset>
				<div className="game-controls">
					{!isPlayerOverviewOpen &&
						(!isSeatOrderLocked || seatZoom > MIN_SEAT_ZOOM) && (
							<SeatCircleControls
								language={language}
								onRotate={
									isSeatOrderLocked
										? undefined
										: (direction) =>
												setNorthAngle((angle) =>
													normalizeNorthAngle(
														angle + direction * NORTH_ROTATION_STEP,
													),
												)
								}
								onPan={seatZoom > MIN_SEAT_ZOOM ? panSeatViewport : undefined}
							/>
						)}
					<nav className="game-time-controls" aria-label={t("game.flow")}>
						<span className="visually-hidden" role="status">
							{phaseText}
						</span>
						{currentNight === 0 ? (
							<button
								ref={showRolesButtonRef}
								type="button"
								className={!roleReveal ? "button-disabled" : undefined}
								disabled={!roleReveal}
								onClick={() => {
									restoreShowRolesFocusRef.current = true;
									setIsRoleRevealed(false);
									setRoleRevealIndex(0);
								}}
							>
								{t("game.showRoles")}
							</button>
						) : (
							<button type="button" onClick={onRewindTime}>
								{t("common.back")}
							</button>
						)}
						<button
							type="button"
							className={
								isNightListOpen ? "prominent-button-active" : undefined
							}
							aria-pressed={isNightListOpen}
							onClick={() =>
								setIsNightListOpen((open) => {
									if (open) setNightActionSelection(undefined);
									return !open;
								})
							}
						>
							{t("game.nightList")}
						</button>
						<button
							type="button"
							onClick={() => {
								if (
									currentTime.phase === "day" &&
									currentTime.currentNight + 1 > 1
								) {
									setCheckedNightPlayers(new Set());
									setNightActionSelection(undefined);
								}
								onAdvanceTime();
							}}
						>
							{t("common.next")}
						</button>
					</nav>
				</div>
				{audio.status === "blocked" ? (
					<button
						type="button"
						data-testid="game-audio-start"
						onClick={audio.startAudio}
					>
						{t("audio.start")}
					</button>
				) : audio.status === "unavailable" ? (
					<p role="status">{t("audio.unavailable")}</p>
				) : null}

				<div className="visually-hidden" role="status">
					{seatSelectionText}
				</div>
				<section className="seat-details">
					<header className="seat-details__header">
						<div className="seat-details__title">
							<h2>
								{isNightListOpen
									? t("game.nightList")
									: selectedSeat
										? t("game.seat", { seat: selectedSeat })
										: t("game.details")}
							</h2>
							{isSetupPhase && selectedSeat && !isNightListOpen ? (
								<fieldset className="seat-details__seat-actions">
									<legend className="visually-hidden">
										{t("game.actionsForSeat", { seat: selectedSeat })}
									</legend>
									<button
										type="button"
										className="icon-button interactive-surface danger-action"
										aria-label={t("game.deleteSelectedSeat", {
											seat: selectedSeat,
										})}
										onClick={() => requestSeatAction("delete", selectedSeat)}
									>
										<span aria-hidden="true">🗑</span>
									</button>
									<button
										type="button"
										className="icon-button interactive-surface"
										aria-label={t("game.addPlayerAfterSelectedSeat", {
											seat: selectedSeat,
										})}
										onClick={() => requestSeatAction("add", selectedSeat)}
									>
										<span aria-hidden="true">+</span>
									</button>
								</fieldset>
							) : null}
						</div>
						<button
							type="button"
							className="icon-button interactive-surface seat-details__fullscreen-button"
							aria-label={
								isDetailsFullscreen
									? t("game.restoreSplitView")
									: t("game.showDetailsFullscreen")
							}
							aria-pressed={isDetailsFullscreen}
							onClick={() =>
								setIsDetailsFullscreen((fullscreen) => !fullscreen)
							}
						>
							<span aria-hidden="true">{isDetailsFullscreen ? "↙" : "⛶"}</span>
						</button>
					</header>
					{isNightListOpen ? (
						<NightList
							language={language}
							entries={nightList}
							targets={nightAbilityTargets}
							checkedPlayers={checkedNightPlayers}
							targetSelectionRef={nightTargetSelectionRef}
							onSelectionChange={setNightActionSelection}
							onCheckedChange={(playerId, checked) =>
								setCheckedNightPlayers((current) => {
									const next = new Set(current);
									if (checked) next.add(playerId);
									else next.delete(playerId);
									return next;
								})
							}
							onUsePlayerAbility={onUsePlayerAbility}
						/>
					) : editorModel && selectedSeat ? (
						<GamePlayerDetails
							editorModel={editorModel}
							selectedSeat={selectedSeat}
							language={language}
							reduceMotion={reduceMotion}
							onShownRoleLongPress={onShownRoleLongPress}
							onSavePlayer={onSavePlayer}
							onMoveShownRole={onMoveShownRole}
							onChangeShownRole={onChangeShownRole}
							changeSelectedSeat={changeSelectedSeat}
							requestSeatAction={requestSeatAction}
							setEditingStatusId={setEditingStatusId}
						/>
					) : emptySeatEditorModel && selectedSeat ? (
						<div className="player-editor empty-seat-editor">
							<label className="player-editor__field">
								<span>{t("game.player")}</span>
								<select
									value=""
									onChange={(event) => {
										const option = emptySeatEditorModel.playerOptions.find(
											(candidate) => candidate.value === event.target.value,
										);
										if (!option) return;
										onSavePlayer({
											originalPlayerId: option.value,
											player: option.player,
											seatNumber: selectedSeat,
										});
									}}
								>
									<option value="">{t("game.selectPlayer")}</option>
									{emptySeatEditorModel.playerOptions.map((option) => (
										<option value={option.value} key={option.value}>
											{option.label}
										</option>
									))}
								</select>
							</label>
							<button
								type="button"
								onClick={() =>
									onSavePlayer({
										originalPlayerId: null,
										player: emptySeatEditorModel.newPlayer,
										seatNumber: selectedSeat,
									})
								}
							>
								{t("game.addPlayer")}
							</button>
							<button
								type="button"
								className="danger-action"
								onClick={() => {
									if (!onDeleteEmptySeat(selectedSeat)) return;
									captureSeatPositions();
									setSeatVisuals((current) =>
										current.filter((_, index) => index !== selectedSeat - 1),
									);
									setSelectedSeat(undefined);
								}}
							>
								{t("game.deleteEmptySeat")}
							</button>
						</div>
					) : (
						<p>
							{selectedSeat ? t("game.emptySeat") : t("game.selectSeatPrompt")}
						</p>
					)}
				</section>
			</section>
			{saveWorkflow.saveError &&
			!isMenuOpen &&
			!saveWorkflow.saveAsMode &&
			!saveWorkflow.isExitDialogOpen &&
			!saveWorkflow.isSaveRecoveryOpen ? (
				<p className="load-error" role="alert">
					{saveWorkflow.saveError}
				</p>
			) : null}
			{isMenuOpen ? (
				<GameMenu
					language={language}
					restored={game.restored}
					saving={saveWorkflow}
					canSaveAs={Boolean(onSuggestSaveAsName && onSaveAs)}
					canSaveAsTemplate={Boolean(onSuggestTemplateName && onSaveAsTemplate)}
					canShufflePlayers={canShufflePlayers}
					onClose={() => setIsMenuOpen(false)}
					requestExit={requestExit}
					onManageGameEntities={onManageGameEntities}
					onRandomizeRoles={onRandomizeRoles}
					onShufflePlayers={() => setIsShuffleConfirmationOpen(true)}
					onEditRolesForShowing={onEditRolesForShowing}
					onShowLog={() => {
						restoreLogFocusRef.current = true;
						setIsLogOpen(true);
					}}
					onOpenSettings={onOpenSettings}
				/>
			) : null}
			{isShuffleConfirmationOpen ? (
				<ModalDialog
					open
					onClose={() => setIsShuffleConfirmationOpen(false)}
					className="seat-action-confirmation"
					role="alertdialog"
					labelledBy="shuffle-players-confirmation-title"
				>
					<h2 id="shuffle-players-confirmation-title">
						{t("game.menu.shufflePlayers")}
					</h2>
					<div className="exit-dialog-actions centered-dialog-actions seat-action-confirmation__actions">
						<button type="button" onClick={confirmShufflePlayers}>
							{t("common.ok")}
						</button>
						<button
							type="button"
							data-modal-initial-focus
							onClick={() => setIsShuffleConfirmationOpen(false)}
						>
							{t("common.cancel")}
						</button>
					</div>
				</ModalDialog>
			) : null}
			{pendingSeatAction ? (
				<ModalDialog
					open
					onClose={() => setPendingSeatAction(undefined)}
					className="seat-action-confirmation"
					role="alertdialog"
					labelledBy="seat-action-confirmation-title"
				>
					<h2 id="seat-action-confirmation-title">
						{pendingSeatAction.action === "delete" ? (
							<>
								{t("game.seat", { seat: pendingSeatAction.seatNumber })}
								<br />
								{t("game.playerWithName", {
									name: pendingSeatAction.playerName,
								})}
								<br />
								{t("game.deleteQuestion")}
							</>
						) : (
							<>
								{t("game.newSeatAfter")}
								<br />
								{t("game.seat", { seat: pendingSeatAction.seatNumber })}
								<br />
								{t("game.playerWithName", {
									name: pendingSeatAction.playerName,
								})}
								<br />
								{t("game.addQuestion")}
							</>
						)}
					</h2>
					<div className="exit-dialog-actions centered-dialog-actions seat-action-confirmation__actions">
						<button
							type="button"
							className={
								pendingSeatAction.action === "delete"
									? "danger-action"
									: undefined
							}
							onClick={confirmSeatAction}
						>
							{t("common.ok")}
						</button>
						<button
							type="button"
							data-modal-initial-focus
							onClick={() => setPendingSeatAction(undefined)}
						>
							{t("game.seatActionCancel")}
						</button>
					</div>
				</ModalDialog>
			) : null}
			<GameSaveDialogs
				workflow={saveWorkflow}
				restored={game.restored}
				onExit={onExit}
				onSaveAndExit={onSaveAndExit}
				language={language}
			/>
			{editingStatusId && editorModel && selectedSeat ? (
				<StatusEditorDialog
					language={language}
					status={editorModel.statuses.find(
						(status) => status.id === editingStatusId,
					)}
					statusOptions={editorModel.statusOptions}
					onClose={() => setEditingStatusId(undefined)}
					onSave={(changes) => {
						const saved = onSavePlayer({
							originalPlayerId: editorModel.originalPlayerId,
							player: updatePlayerDraftStatus(
								editorModel.player,
								editingStatusId,
								changes,
							),
							seatNumber: selectedSeat,
						});
						if (saved !== false) setEditingStatusId(undefined);
					}}
					onDelete={() => {
						const saved = onSavePlayer({
							originalPlayerId: editorModel.originalPlayerId,
							player: {
								...editorModel.player,
								statuses: editorModel.player.statuses.filter(
									(status) => status.id !== editingStatusId,
								),
							},
							seatNumber: selectedSeat,
						});
						if (saved !== false) setEditingStatusId(undefined);
					}}
				/>
			) : null}
		</main>
	);
}

function updatePlayerDraftStatus(
	player: PlayerDraft,
	statusInstanceId: string,
	changes: {
		statusId: string;
		fromNight: number;
		untilNight: number | null;
		note?: string;
	},
): PlayerDraft {
	return {
		...player,
		statuses: player.statuses.map((status) =>
			status.id === statusInstanceId ? { ...status, ...changes } : status,
		),
	};
}
