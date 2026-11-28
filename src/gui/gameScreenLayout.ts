import type { ResolvedTheme } from "../application/ports/systemThemePort";

export const MIN_SEAT_ZOOM = 1;

export const MAX_SEAT_ZOOM = 2;

export const SEAT_ZOOM_STEP = 0.25;

const SEAT_COLOR_OPACITY = 0.4;

export const SEAT_DRAG_RETURN_FALLBACK_MS = 240;

export const INITIAL_NORTH_ANGLE = -Math.PI / 2;

export const NORTH_MARKER_RADIUS_PERCENT = 47;

export const NORTH_ROTATION_STEP = Math.PI / 12;

export const SEAT_PAN_STEP = 0.2;

export const SHOWN_ROLE_LONG_PRESS_MS = 450;

export const SHOWN_ROLE_POINTER_MOVE_THRESHOLD_PX = 6;

type RgbColor = readonly [red: number, green: number, blue: number];

type SeatPan = Readonly<{ x: number; y: number }>;

type ViewportSize = Readonly<{ width: number; height: number }>;

export type SeatDragVisual = Readonly<{
	key: string;
	offsetX: number;
	offsetY: number;
	returning: boolean;
}>;

const seatBaseColors: Record<ResolvedTheme, RgbColor> = {
	dark: [0x29, 0x2c, 0x33],
	light: [0xff, 0xff, 0xff],
};

const seatTextColors = {
	dark: { css: "var(--seat-text-dark)", rgb: [0x25, 0x22, 0x1e] },
	light: { css: "var(--seat-text-light)", rgb: [0xf6, 0xf1, 0xe7] },
} as const satisfies Record<"dark" | "light", { css: string; rgb: RgbColor }>;

export function clampSeatZoom(zoom: number): number {
	return Math.min(MAX_SEAT_ZOOM, Math.max(MIN_SEAT_ZOOM, zoom));
}

export function clampSeatPan(
	pan: SeatPan,
	zoom: number,
	viewport: ViewportSize,
): SeatPan {
	const maxX = (viewport.width * (zoom - 1)) / 2;
	const maxY = (viewport.height * (zoom - 1)) / 2;
	return {
		x: Math.min(maxX, Math.max(-maxX, pan.x)),
		y: Math.min(maxY, Math.max(-maxY, pan.y)),
	};
}

export function revealSeatPan(
	pan: SeatPan,
	zoom: number,
	viewport: DOMRectReadOnly,
	target: DOMRectReadOnly,
): SeatPan {
	const margin = 6;
	const x = Math.max(
		viewport.left + margin - target.left,
		Math.min(0, viewport.right - margin - target.right),
	);
	const y = Math.max(
		viewport.top + margin - target.top,
		Math.min(0, viewport.bottom - margin - target.bottom),
	);
	return clampSeatPan({ x: pan.x + x, y: pan.y + y }, zoom, viewport);
}

export function selectSeatTextColor(
	colors: ReadonlyArray<string | undefined>,
	theme: ResolvedTheme,
): string | undefined {
	const definedColors = colors.filter(
		(color): color is string => color !== undefined,
	);
	if (definedColors.length === 0) return undefined;

	const background = definedColors.reduce(
		(current, color) => compositeRgb(current, parseHexRgb(color)),
		seatBaseColors[theme],
	);
	const backgroundLuminance = relativeLuminance(background);
	const darkContrast = contrastRatio(
		backgroundLuminance,
		relativeLuminance(seatTextColors.dark.rgb),
	);
	const lightContrast = contrastRatio(
		backgroundLuminance,
		relativeLuminance(seatTextColors.light.rgb),
	);
	return darkContrast >= lightContrast
		? seatTextColors.dark.css
		: seatTextColors.light.css;
}

function parseHexRgb(color: string): RgbColor {
	return [
		Number.parseInt(color.slice(0, 2), 16),
		Number.parseInt(color.slice(2, 4), 16),
		Number.parseInt(color.slice(4, 6), 16),
	];
}

function compositeRgb(background: RgbColor, foreground: RgbColor): RgbColor {
	return [
		compositeChannel(background[0], foreground[0]),
		compositeChannel(background[1], foreground[1]),
		compositeChannel(background[2], foreground[2]),
	];
}

function compositeChannel(background: number, foreground: number): number {
	return (
		background * (1 - SEAT_COLOR_OPACITY) + foreground * SEAT_COLOR_OPACITY
	);
}

function relativeLuminance(color: RgbColor): number {
	const [red, green, blue] = color.map((channel) => {
		const normalized = channel / 255;
		return normalized <= 0.04045
			? normalized / 12.92
			: ((normalized + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrastRatio(first: number, second: number): number {
	const lighter = Math.max(first, second);
	const darker = Math.min(first, second);
	return (lighter + 0.05) / (darker + 0.05);
}

export function touchDistance(touches: TouchList): number {
	const first = touches.item(0);
	const second = touches.item(1);
	return first && second
		? Math.hypot(second.clientX - first.clientX, second.clientY - first.clientY)
		: 0;
}

export function normalizeNorthAngle(angle: number): number {
	if (angle > Math.PI) return angle - 2 * Math.PI;
	if (angle <= -Math.PI) return angle + 2 * Math.PI;
	return angle;
}

export function moveVisualToSeat<T>(
	items: T[],
	fromSeatNumber: number,
	targetSeatNumber: number,
	replaceEmptyTarget = false,
): T[] {
	const result = [...items];
	if (replaceEmptyTarget) {
		const fromIndex = fromSeatNumber - 1;
		const targetIndex = targetSeatNumber - 1;
		[result[fromIndex], result[targetIndex]] = [
			result[targetIndex],
			result[fromIndex],
		];
		return result;
	}
	const [moved] = result.splice(fromSeatNumber - 1, 1);
	result.splice(targetSeatNumber - 1, 0, moved);
	return result;
}
