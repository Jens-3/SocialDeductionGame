// Inherit shared translations; keep only regional differences here.
import type { GuiTranslationKey } from "./de";
import type { GuiTranslationMessage } from "./messages";
import { portugueseGuiMessages } from "./pt";

export const brazilianPortugueseGuiMessages = {
	...portugueseGuiMessages,

	"common.share": "Compartilhar",
	"common.rename": "Renomear",
	"common.delete": "Excluir",
	"common.deletePermanently": "Excluir permanentemente",
	"common.next": "Próximo",
	"common.save": "Salvar",
	"common.saving": "Salvando …",
	"home.latestSave": "Último jogo salvo",
	"home.manageScenarios": "Gerenciar cenários",
	"home.settings": "Configurações",
	"home.exitApp": "Sair do aplicativo",
	"home.exitQuestion": "Sair do aplicativo?",
	"home.activeWrites": {
		plural: {
			one: "Ainda está ativa {count} operação de salvamento.",
			many: "{count} operações de salvamento ainda estão ativas.",
			other: "Ainda estão ativas {count} operações de salvamento.",
		},
	},
	"loadGame.search": "Pesquisar jogos salvos",
	"loadGame.reading": "Lendo jogos salvos …",
	"loadGame.repairImportQuestion": "Reparar o arquivo de importação?",
	"loadGame.alreadyExists": "O jogo salvo já existe",
	"loadGame.existingFile": "Arquivo existente",
	"loadGame.importedFile": "Arquivo importado",
	"loadGame.overwriteExisting": "Substituir o arquivo existente",
	"loadGame.loading": "Carregando …",
	"loadGame.noMatches": "Não foram encontrados jogos salvos correspondentes.",
	"loadGame.deleteQuestion": "Excluir mesmo “{name}”?",
	"loadGame.readError": "Não foi possível ler o jogo salvo.",
	"scenarios.title": "Gerenciar cenários",
	"scenarios.reading": "Lendo cenários …",
	"scenarios.templateMetadata": {
		plural: {
			one: "{count} assento · {ruleSet}",
			many: "{count} assentos · {ruleSet}",
			other: "{count} assentos · {ruleSet}",
		},
	},
	"scenarios.savedAt": "Salvo: {date}",
	"scenarios.detailsReading": "Lendo detalhes …",
	"scenarios.shared": "“{name}” compartilhado.",
	"scenarios.copySaved": "Nova cópia salva.",
	"scenarios.changesSaved": "Alterações salvas.",
	"scenarios.justSaved": "Salvo agora",
	"scenarios.detailShared": "Cenário compartilhado.",
	"scenarios.deleted": "“{name}” excluído.",
	"scenarios.repairImportQuestion": "Reparar o arquivo de importação?",
	"scenarios.deleteQuestion": "Excluir mesmo “{name}”?",
	"settings.title": "Configurações",
	"settings.appearance": "Aparência",
	"settings.keepScreenAwake": "Manter a tela ativa",
	"settings.createBackup": "Criar backup",
	"settings.shareBackup": "Compartilhar backup",
	"settings.shareLibrary": "Enviar a biblioteca através de outro aplicativo",
	"settings.backupShared": "Backup compartilhado.",
	"settings.deleteAllData": "Excluir todos os dados",
	"settings.about": "Sobre",
	"settings.backupCreated": "Backup da biblioteca criado.",
	"settings.saveFailedTitle": "Não foi possível salvar as configurações.",
	"settings.saveFailedQuestion": "Deseja tentar novamente?",
	"error.details.stack": "Rastreamento da pilha",
	"error.unexpected": "Erro inesperado do aplicativo. Comunique este erro.",
	"error.dataNotFound": "Não foi possível encontrar os dados salvos.",
	"error.dataUnreadable": "Não é possível ler os dados salvos.",
	"error.diskFull":
		"O armazenamento está cheio. Libere algum espaço e tente novamente.",
	"error.writeFailed": "Não foi possível salvar os dados em segurança.",
	"error.invalidFileReference": "A referência do arquivo é inválida.",
	"error.invalidJson": "O arquivo não contém JSON válido.",
	"error.invalidDocument": "O arquivo não tem uma estrutura válida.",
	"error.unsupportedVersion": "A versão do arquivo não é suportada.",
	"error.encodingFailed": "Não foi possível ler a codificação do arquivo.",
	"error.invalidObject": "O objeto salvo é inválido.",
	"error.repairFailed": "Não foi possível reparar o objeto salvo.",
	"error.decisionExpired": "A decisão solicitada não está mais ativa.",
	"error.wrongObjectKind":
		"O arquivo selecionado não contém o tipo de objeto esperado.",
	"error.invalidValue": "Um valor inserido é inválido.",
	"error.protectedObject":
		"O objeto atualmente em uso não pode ser alterado nem excluído.",
	"error.unsupportedMediaType":
		"O tipo de arquivo selecionado não é suportado.",
	"error.ruleSetInvalid":
		"O conjunto de regras salvo não tem uma estrutura válida.",
	"error.fileNameInvalid": "O nome do arquivo é inválido.",
	"error.savedDataUnreadable": "Não foi possível ler os dados salvos.",
	"error.savedDataInvalidJson": "Os dados salvos não contêm JSON válido.",
	"error.savedObjectInvalid": "O objeto salvo não tem uma estrutura válida.",
	"error.savedObjectUnsupportedVersion":
		"A versão do objeto salvo não é suportada.",
	"error.savedObjectEncodingFailed":
		"Não foi possível ler a codificação do objeto salvo.",
	"error.savedObjectProcessingFailed":
		"Não foi possível processar o objeto salvo.",
	"error.newFileMissing": "O novo arquivo está ausente.",
	"error.incompleteWrite": "Operação de salvamento incompleta.",
	"error.ruleSetsUnreadable":
		"Não foi possível ler os conjuntos de regras salvos.",
	"errorBoundary.eyebrow": "Erro do aplicativo",
	"success.imported.game": "Jogo salvo “{name}” importado.",
	"success.recovered.game": "Jogo salvo “{name}” recuperado.",
	"success.restored.library": "Biblioteca restaurada a partir da backup.",
	"success.repaired.game": "Jogo salvo “{name}” reparado.",
	"repairReport.acceptedRuleSets": {
		plural: {
			one: "Foi aceito {count} conjunto de regras.",
			many: "{count} conjuntos de regras foram aceitos.",
			other: "Foram aceitos {count} conjuntos de regras.",
		},
	},
	"repairReport.removed.notAnObject":
		"A entrada do conjunto de regras salvo não é um objeto.",
	"repairReport.change.missingStatusDefinitionAdded":
		"Conjunto de regras {ruleSetLabel}: adicionada a definição de estado ausente “{status}”.",
	"repairReport.change.teamUnknownFieldsRemoved":
		"Equipe {index} em {ruleSetLabel}: removidos campos desconhecidos ({fields}).",
	"repairReport.change.ruleSetsContainerReplaced":
		"O ruleSetsById ausente ou inválido foi substituído por um contêiner vazio.",
	"repairReport.change.insertedMissingQuote":
		"Foi inserida uma aspa ausente na posição {position}.",
	"repairReport.change.addedClosingBraces": {
		plural: {
			one: "Foi adicionada uma chave de fecho ausente.",
			many: "Adicionadas {count} chaves de fechamento ausentes.",
			other: "Foram adicionadas {count} chaves de fecho ausente.",
		},
	},
	"repairReport.change.addedOpeningBraces": {
		plural: {
			one: "Foi adicionada uma chave de abertura ausente.",
			many: "Adicionadas {count} chaves de abertura ausentes.",
			other: "Foram adicionadas {count} chaves de abertura ausente.",
		},
	},
	"game.menu.save": "Salvar jogo",
	"game.menu.saveAs": "Salvar jogo como",
	"game.menu.saveAsTemplate": "Salvar jogo como modelo",
	"game.menu.manageEntities": "Gerenciar equipes, papéis e estados",
	"game.menu.showLog": "Mostrar registro",
	"game.menu.settings": "Configurações",
	"game.unlockSeatOrder": "Desbloquear ordem dos assentos",
	"game.lockSeatOrder": "Bloquear ordem dos assentos",
	"game.seatOrder": "Ordem dos assentos",
	"game.zoomControls": "Zoom do círculo de assentos",
	"game.zoomOut": "Reduzir o zoom do círculo de assentos",
	"game.zoomIn": "Aumentar o zoom do círculo de assentos",
	"game.showSeatCircle": "Mostrar círculo de assentos",
	"game.seatAccessible": "Assento {seat}{marker}",
	"game.deleteSeat": "Excluir assento {seat}",
	"game.addPlayerAfterSeat": "Adicionar jogador depois do assento {seat}",
	"game.seat": "Assento {seat}",
	"game.actionsForSeat": "Ações para o assento {seat}",
	"game.deleteSelectedSeat": "Excluir assento selecionado {seat}",
	"game.addPlayerAfterSelectedSeat":
		"Adicionar jogador depois do assento selecionado {seat}",
	"game.showDetailsFullscreen": "Mostrar detalhes em tela inteira",
	"game.manualSeat": "Número do assento",
	"game.selectSeat": "Selecionar assento",
	"game.team": "Equipe",
	"game.rolesWithoutTeam": "Sem equipe",
	"game.deletePlayer": "Excluir jogador",
	"game.deleteEmptySeat": "Excluir assento vazio",
	"game.emptySeat": "Este assento está vazio.",
	"game.selectSeatPrompt": "Selecione um assento.",
	"game.deleteQuestion": "excluir?",
	"game.newSeatAfter": "novo assento depois de",
	"game.unsavedTitle": "O jogo ainda não foi salvo.",
	"game.saveAndExit": "Salvar e sair do jogo",
	"game.exitWithoutSaving": "Sair do jogo sem salvar",
	"game.saveFailedTitle": "Não foi possível salvar o arquivo.",
	"game.targetExists": "Já existe um arquivo com este nome.",
	"game.saveRecoveryQuestion":
		"O que deseja fazer com a operação de salvamento falhada?",
	"game.storageCommandInactive":
		"O comando de armazenamento não está mais ativo.",
	"game.log.title": "Registro",
	"game.log.empty": "Ainda não existem entradas no registro.",
	"game.log.rolesDistributed": {
		plural: {
			one: "{count} papel distribuído aleatoriamente.",
			many: "{count} papéis distribuídos aleatoriamente.",
			other: "{count} papéis distribuídos aleatoriamente.",
		},
	},
	"game.log.selectedRolesDistributed": {
		plural: {
			one: "{count} papel selecionado distribuído aleatoriamente.",
			many: "{count} papéis selecionados distribuídos aleatoriamente.",
			other: "{count} papéis selecionados distribuídos aleatoriamente.",
		},
	},
	"game.log.seatMoved":
		"Jogador {playerName} movido do assento {fromSeat} para o assento {toSeat}.",
	"game.log.seatsSwapped": "Foram trocados os assentos {seatA} e {seatB}.",
	"game.log.playerAppended":
		"Jogador {playerName} colocado no assento {toSeat}.",
	"game.log.playerInserted":
		"Jogador {playerName} inserido no assento {toSeat}.",
	"game.log.playerRemoved":
		"Jogador {playerName} removido do assento {fromSeat}.",
	"game.log.seatOrderChanged": "Ordem dos assentos alterada.",
	"game.roleReveal.prompt":
		"Mostre a {player} (assento {seat}) o respectivo papel. Toque para revelar.",
	"game.overview.seat": "Assento",
	"game.overview.playerAccessible": "{name}, assento {seat}{marker}",
	"recovery.kind.game": "jogo salvo",
	"recovery.backupFile": "arquivo de backup",
	"recovery.temporaryFile": "arquivo temporário de recuperação",
	"recovery.incompleteSave": "Operação de salvamento incompleta",
	"recovery.orphanedFile":
		"Foi encontrado um {recoveryFile}, mas falta o arquivo correspondente ao {kind}.",
	"recovery.twoFiles":
		"Foram encontrados um arquivo antigo e um potencialmente novo para {kind} “{id}”.",
	"recovery.keepOld": "Manter arquivo antigo",
	"recovery.keepNew": "Manter arquivo novo",
	"recovery.keepBothFiles": "Manter ambos os arquivos",
	"recovery.exportBrokenFile": "Exportar arquivo danificado",
	"recovery.invalidObjectTitle": "Detectado objeto salvo inválido",
	"recovery.file": "Arquivo",
	"recovery.suggestedFileName": "Nome de arquivo sugerido",
	"recovery.repairFileName": "Reparar nome do arquivo",
	"recovery.deleteObject": "Excluir objeto",
	"recovery.reason.invalidRuleSet":
		"O conjunto de regras salvo não tem uma estrutura válida.",
	"recovery.reason.invalidFileName":
		"O arquivo JSON não segue as convenções de nomenclatura.",
	"recovery.reason.decodeFailed": "Não foi possível decodificar o arquivo.",
	"recovery.reason.invalidJson": "O arquivo não contém JSON válido.",
	"recovery.reason.invalidGame": "O JSON não é um jogo salvo válido.",
	"recovery.library.orphanedTemporary":
		"Foi encontrado um arquivo temporário de recuperação, mas falta a biblioteca correspondente.",
	"recovery.library.orphanedBackup":
		"Foi encontrado um arquivo de backup, mas falta a biblioteca correspondente.",
	"recovery.library.decodeFailed":
		"Não foi possível decodificar o arquivo da biblioteca.",
	"recovery.library.invalidJson":
		"O arquivo da biblioteca não contém JSON válido.",
	"recovery.library.restoreBackup": "Restaurar backup",
	"roleDistribution.teamDistribution": "Distribuição das equipes",
	"roleDistribution.random.detail":
		"Definir os tamanhos das equipes e sortear papéis",
	"roleDistribution.manual.detail":
		"Atribuir os papéis mais tarde no tela do jogo",
	"roleDistribution.overwriteRunning":
		"O jogo já está em andamento. Os papéis reais, mostrados e noturnos existentes serão substituídos.",
	"scenarioEditor.teams": "Equipes",
	"scenarioEditor.readingDetails": "Lendo detalhes …",
	"scenarioEditor.new.teams": "Nova equipe",
	"scenarioEditor.saveChange": "Salvar alteração",
	"scenarioEditor.saveAsNewRuleSet":
		"Salvar alteração como novo conjunto de regras",
	"scenarioEditor.saveAsNewTemplate": "Salvar alteração como novo modelo",
	"scenarioEditor.saveCopy": "Salvar como cópia",
	"scenarioEditor.unsavedChanges": "As alterações ainda não foram salvas.",
	"scenarioEditor.unsavedRuleSet": "O conjunto de regras ainda não foi salvo.",
	"scenarioEditor.unsavedTemplate": "O modelo ainda não foi salvo.",
	"scenarioEditor.saveAndExit": "Salvar e sair",
	"scenarioEditor.exitWithoutSaving": "Sair sem salvar",
	"scenarioEditor.teamOrder": "Ordem das equipes",
	"scenarioEditor.defaultDuration": "Duração padrão em noites (0 = infinito)",
	"scenarioEditor.team": "Equipe",
	"scenarioEditor.deleteQuestion": "Excluir mesmo “{name}”?",
	"app.exited": "A aplicativo foi encerrada.",
	"app.restart": "Reiniciar aplicativo",
	"appError.checkFiles": "Não foi possível verificar os arquivos.",
	"appError.settingsUpdate": "Não foi possível alterar as configurações.",
	"appError.settingsOpen": "Não foi possível abrir as configurações.",
	"appError.restoreOldFile": "Não foi possível restaurar o arquivo antigo.",
	"appError.saveGamesUnavailable": "Não é possível salvar jogos.",
	"appError.saveTemplatesUnavailable": "Não é possível salvar modelos.",
	"appError.changeSeatOrder": "Não foi possível alterar a ordem dos assentos.",
	"appError.savePlayer": "Não foi possível salvar o jogador.",
	"appError.deleteEmptySeat": "Não foi possível excluir o assento vazio.",
	"appError.deletePlayer": "Não foi possível excluir o jogador.",
	"startup.initializeFiles":
		"Não foi possível inicializar os arquivos do aplicativo.",
	"startup.repairFileNames":
		"Não foi possível reparar os nomes internos dos arquivos.",
	"startup.loadSettings":
		"Não foi possível carregar as configurações. Serão utilizados os valores padrão.",
	"startup.rootMissing": "O elemento HTML com o ID “root” está ausente.",
} satisfies Record<GuiTranslationKey, GuiTranslationMessage>;
