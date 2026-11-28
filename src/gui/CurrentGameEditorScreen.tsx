import type {
	GameState,
	LoadedGameDocument,
} from "../application/gameUseCases";
import type { ScenarioEditorFactory } from "../application/scenarioEditor";
import { createGuiTranslator } from "./i18n/translate";
import { ScenarioDetailScreen } from "./ScenarioDetailScreen";
import type { ScenarioSummary } from "./scenarioLibraryShared";

export function CurrentGameEditorScreen({
	game,
	editorFactory,
	language = "de",
	onSave,
	onCancel,
}: {
	game: LoadedGameDocument;
	editorFactory?: ScenarioEditorFactory;
	language?: string;
	onSave: (document: GameState) => void;
	onCancel: () => void;
}) {
	const t = createGuiTranslator(language);
	const scenario: ScenarioSummary = {
		storageKey: game.storageKey ?? game.id,
		id: game.id,
		name: game.displayName,
		names: {},
		type: "template",
		metadata: t("game.currentGame"),
		detail: t("scenarioEditor.workingCopy"),
	};
	return (
		<ScenarioDetailScreen
			editorFactory={editorFactory}
			language={language}
			scenario={scenario}
			data={game.document}
			onBack={onCancel}
			allScenarios={[]}
			isCurrentGame
			onSaveCurrentGame={onSave}
		/>
	);
}
