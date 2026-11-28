import {
	Component,
	lazy,
	type ReactNode,
	Suspense,
	use,
	useState,
} from "react";
import {
	loadPickerConfig,
	pickerLocale,
	usePickerTheme,
} from "./emojiPicker/settings";
import "./RoleSymbolPicker.css";
import { createGuiTranslator } from "./i18n/translate";

const Picker = lazy(() => import("./emojiPicker/EmojiPickerReact"));

class PickerErrorBoundary extends Component<
	{ children: ReactNode; message: string },
	{ failed: boolean }
> {
	state = { failed: false };
	static getDerivedStateFromError() {
		return { failed: true };
	}
	render() {
		return this.state.failed ? (
			<p role="alert">{this.props.message}</p>
		) : (
			this.props.children
		);
	}
}

function ConfiguredPicker({
	locale,
	language,
	theme,
	onSelect,
}: {
	locale: string;
	language: string;
	theme: "light" | "dark";
	onSelect: (emoji: string) => void;
}) {
	const config = use(loadPickerConfig(locale));
	return (
		<Picker
			config={config}
			language={language}
			theme={theme}
			onSelect={onSelect}
		/>
	);
}

export function RoleSymbolPicker({
	language = "en",
	onSelect,
}: {
	language?: string;
	onSelect: (emoji: string) => void;
}) {
	const [open, setOpen] = useState(false);
	const locale = pickerLocale(language);
	const theme = usePickerTheme();
	const t = createGuiTranslator(language);
	return (
		<details
			className="role-symbol-picker"
			onToggle={(event) => setOpen(event.currentTarget.open)}
			onKeyDown={(event) => {
				if (event.key === "Enter" && event.target instanceof HTMLInputElement)
					event.preventDefault();
			}}
		>
			<summary>{t("emoji.pick")}</summary>
			{open && (
				<PickerErrorBoundary key={language} message={t("emoji.loading_error")}>
					<Suspense fallback={<p>{t("emoji.loading")}</p>}>
						<ConfiguredPicker
							locale={locale}
							language={language}
							theme={theme}
							onSelect={onSelect}
						/>
					</Suspense>
				</PickerErrorBoundary>
			)}
		</details>
	);
}
