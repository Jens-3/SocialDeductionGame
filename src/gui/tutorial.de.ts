export const germanTutorial = {
	title: "Deine erste Partie leiten",
	language: "Deutsch",
	contentsLabel: "Inhalt",
	introduction:
		"Diese Anleitung führt dich durch die Vorbereitung und die wichtigsten Funktionen während einer Partie. Du kannst sie jederzeit schließen und später wieder öffnen. Die App unterstützt dich bei der Spielleitung; welche Regeln gelten, richtet sich nach eurem Regelwerk.",
	chapters: [
		{
			id: "preparation",
			title: "1. Bereite die Partie vor",
			sections: [
				{
					id: "setup",
					title: "1.1 Regelwerk bzw. Vorlage auswählen",
					paragraphs: [
						"Öffne „Neues Spiel“. Du kannst mit einem Regelwerk oder einer gespeicherten Vorlage beginnen.",
					],
					bullets: [
						{
							label: "Regelwerk",
							text: "Wähle das Regelwerk und lege die Spieleranzahl fest.",
						},
						{
							label: "Vorlage",
							text: "Verwende einen bereits vorbereiteten Spielaufbau. Die Spieleranzahl ist vorgegeben und die Rollen sind bereits verteilt.",
						},
					],
					closingParagraph:
						"Vergib bei Bedarf einen Spielnamen und tippe auf „Spiel vorbereiten“. Wenn du eine bestehende Partie fortsetzen möchtest, öffne stattdessen „Spielstand laden“ und wähle den passenden Spielstand.",
				},
				{
					id: "distribution",
					title: "1.2 Rollen auswählen und verteilen",
					paragraphs: [
						"Lege bei einem neuen Spiel aus einem Regelwerk fest, welche Rollen mitspielen sollen, und verteile sie auf die Personen. Bei einer Vorlage ist die Rollenverteilung bereits vorbereitet.",
						"Prüfe vor dem Start, ob die Namen, Sitzplätze und Rollen zu eurer Runde passen. Achte beim Zeigen der Rollen darauf, dass jede Person nur die für sie bestimmten Informationen sieht.",
					],
				},
			],
		},
		{
			id: "moderation",
			title: "2. Leite die Partie",
			sections: [
				{
					id: "screen",
					title: "2.1 Spielbildschirm kennenlernen",
					paragraphs: [
						"Oben findest du die Kopfzeile mit dem Zurück-Pfeil ‹, dem Spielnamen und den Bedienelementen. Auf schmalen Bildschirmen kannst du den Spielnamen über den kleinen Aufklapppfeil ein- und ausblenden. Mit dem Schloss kannst du in der Sitzkreisansicht die Sitzordnung zum Verschieben freigeben oder sperren.",
						"Über dem **Spielfeld** steht die aktuelle Phase. Im laufenden Spiel steht die Nummer neben Tag oder Nacht. Mit „Spielerübersicht anzeigen“ öffnest du die Tabelle mit den vollständigen Namen. Mit „Sitzkreis anzeigen“ wechselst du zurück.",
						"In der Mitte siehst du die Personen an ihren nummerierten Sitzplätzen im Sitzkreis oder als Einträge in der Spielerübersicht. Tippe auf eine Person, um sie auszuwählen. Den Sitzkreis kannst du mit − und + verkleinern oder vergrößern.",
						"Unter dem Spielfeld liegen die **Ablauf-Schaltflächen**. Während des Setups stehen dort „Rollen zeigen“, „Nachtliste“ und „Weiter“. Später ersetzt „Zurück“ die Rollenanzeige und führt zur vorherigen Spielphase; „Weiter“ führt zur nächsten Phase.",
						"Ganz unten befindet sich der **Detailbereich**. Dort bearbeitest du die ausgewählte Person mit Namen, Rollen, Lebensstatus und Zuständen. Wenn du „Nachtliste“ öffnest, erscheint stattdessen die Nachtliste. Über das Vollbild-Symbol im Detailbereich kannst du diesen vergrößern und anschließend wieder zur geteilten Ansicht zurückkehren.",
						"Das aufklappbare Spielmenü öffnest du über die drei Punkte ⋯ oben rechts. Dort findest du unter anderem die Speicherfunktionen, die Rollenverteilung, die Einstellungen und dieses Tutorial.",
						"Zur Startseite kommst du über den Pfeil ‹ ganz oben links in der Kopfzeile. Wenn noch ungespeicherte Änderungen vorliegen, erscheint zuerst eine Nachfrage zum Speichern. Verwechsle diesen Pfeil nicht mit „Zurück“ unter dem Spielfeld: Diese Schaltfläche steuert den Spielablauf.",
					],
				},
				{
					id: "setup-players",
					title: "2.2 Spielernamen und Rollen im Setup vergeben",
					paragraphs: [
						"Bleibe zunächst in der Setup-Phase. Wähle einen Sitzplatz im Sitzkreis oder eine Person in der Spielerübersicht aus. Falls die Nachtliste geöffnet ist, schließe sie über „Nachtliste“, um wieder die Personendetails zu sehen.",
						"Trage im Detailbereich unter „Spielername“ den Namen ein. Tippe danach außerhalb des Feldes oder drücke die Eingabetaste, um die Änderung zu übernehmen. Wiederhole dies für die weiteren Personen.",
						"Wähle im Feld „Tatsächliche Rolle“ die passende Rolle aus. Die Auswahl wird direkt übernommen. Bei einer frischen Zuordnung werden die gezeigte Rolle und die Nachtrolle entsprechend mitgesetzt. Bereits abweichend eingestellte Rollen können erhalten bleiben; kontrolliere deshalb auch diese Felder.",
						"Wenn Rollen bereits verteilt wurden, prüfe die vorhandenen Zuordnungen. Über die drei Punkte ⋯ und „Rollen zufällig vergeben“ kannst du die Rollenverteilung erneut öffnen. Beachte dabei die Nachfrage zum Überschreiben bereits vergebener Rollen.",
						"Um jeder Person ihre Rolle zu zeigen, tippe während des Setups unter dem Spielfeld auf „Rollen zeigen“. Die Anzeige nennt zunächst die Person und ihren Sitzplatz, ohne die Rolle aufzudecken. Richte das Gerät so aus, dass nur diese Person mitlesen kann.",
						"Tippe auf die große Anzeigefläche, um die gezeigte Rolle aufzudecken. Tippe erneut darauf, um sie wieder zu verbergen. Erst dann sind „Zurück“ und „Weiter“ sichtbar. Mit „Weiter“ wechselst du zur nächsten Person, deren Rolle zunächst ebenfalls verborgen ist.",
						"Wiederhole das Aufdecken und Verbergen für alle Personen. Nach der letzten Person führt „Weiter“ zurück zum Spielbildschirm. Angezeigt werden die hinterlegten gezeigten Rollen; diese können von der tatsächlichen Rolle abweichen. Prüfe die Zuordnungen vor dem Weitergeben des Geräts.",
					],
				},
				{
					id: "night-list",
					title: "2.3 Nachtliste verwenden",
					paragraphs: [
						"Öffne die „Nachtliste“, um die nächtlichen Rollenaktionen durchzugehen. Die erste Nacht kann einen anderen Ablauf haben als spätere Nächte. Orientiere dich an der Liste für die aktuelle Nacht.",
						"Rufe die Personen nacheinander auf und führe ihre Aktionen entsprechend eurem Regelwerk durch. Wenn die App für eine Aktion Bedienelemente anbietet, wähle die Aktion und gegebenenfalls eine Zielperson aus.",
						"Prüfe die Auswahl, bevor du auf „Ausführen“ tippst. Achte anschließend auf die Rückmeldung der App und kontrolliere den entstandenen Spielzustand.",
					],
				},
				{
					id: "phases",
					title: "2.4 Zwischen Nacht und Tag wechseln",
					paragraphs: [
						"Wenn die vorgesehenen Nachtaktionen abgeschlossen sind, wechsle zur Tagphase. Am Tag leitest du die Diskussion und die weiteren Schritte eures Regelwerks. Halte Veränderungen bei den betroffenen Personen in der App fest.",
						"Wechsle anschließend zur nächsten Nacht. Prüfe vor jedem Phasenwechsel, ob alle vorgesehenen Aktionen abgeschlossen und die Lebenszustände sowie Status aktuell sind. Behalte die angezeigte Phase und Nachtzahl im Blick.",
					],
				},
				{
					id: "roles",
					title: "2.5 Rollenfelder verstehen",
					paragraphs: [],
					bullets: [
						{
							label: "Gezeigte Rolle",
							text: "Hier hinterlegst du die Rollen, die der Person während des Setups angezeigt werden. Wenn du ihr nur eine Rolle zeigst, wird sie in der Regel annehmen, dass dies ihre tatsächliche Rolle ist. Je nach Regelwerk kannst du ihr auch mehrere Rollen zeigen.",
						},
						{
							label: "Tatsächliche Rolle",
							text: "Dies ist die Rolle, die die Person tatsächlich hat, unabhängig davon, ob sie diese kennt. Sie bestimmt auch, welche Nachtaktionen du für diese Person in der App ausführen kannst.",
						},
						{
							label: "Nachtrolle",
							text: "Sie bestimmt anhand der im Regelwerk hinterlegten Reihenfolge die Position der Person in der Nachtliste und damit, wann du sie aufrufst. Die verfügbaren Aktionen richten sich weiterhin nach der tatsächlichen Rolle.",
						},
						{
							label: "Behauptete Rolle",
							text: "Hier kannst du die Rolle notieren, die die Person öffentlich zu haben behauptet. Das Feld ist optional und beeinflusst weder den Nachtablauf noch die verfügbaren Aktionen in der App. Welche Bedeutung öffentliche Behauptungen im Spiel haben, hängt von eurem Regelwerk ab.",
						},
					],
					closingParagraph:
						"Beispiel: Eine Person soll glauben, Rolle A zu sein, hat aber tatsächlich Rolle B. Hinterlege Rolle A als gezeigte Rolle und Rolle B als tatsächliche Rolle. Wenn die Person zum Zeitpunkt von Rolle A aufgerufen werden soll, damit sie in diesem Glauben bleibt, wähle auch Rolle A als Nachtrolle. Die in der App verfügbaren Nachtaktionen stammen weiterhin von Rolle B. Behauptet die Person öffentlich, Rolle C zu haben, kannst du dies zusätzlich als behauptete Rolle festhalten. Prüfe nach Änderungen auch die übrigen Rollenfelder.",
				},
				{
					id: "statuses",
					title: "2.6 Lebenszustand und Status verwalten",
					paragraphs: [
						"Der Lebenszustand hält fest, ob eine Person lebt oder tot ist. Zusätzliche Status beschreiben besondere Zustände oder Effekte aus eurem Regelwerk.",
						"Öffne die betreffende Person und gehe zum Bereich „Zustände“, um einen Status zu vergeben oder zu bearbeiten. Prüfe den gewählten Status, seine Laufzeit und eine gegebenenfalls hinterlegte Notiz.",
						"Mit „Von Nacht“ und „Bis Nacht“ legst du den Gültigkeitszeitraum fest. Kontrolliere die eingetragenen Nachtzahlen, wenn ein Effekt nur vorübergehend gelten soll.",
						"Welche spielerischen Folgen ein Status hat, richtet sich nach eurem Regelwerk. Prüfe nach einer Aktion, ob weitere Änderungen durch dich als Spielleitung erforderlich sind.",
					],
				},
			],
		},
		{
			id: "saving",
			title: "3. Speichere deine Partie",
			sections: [
				{
					id: "save",
					title: "Speichern und später fortsetzen",
					paragraphs: [
						"Im aufklappbaren Spielmenü findest du die Speicherfunktionen. Speichere insbesondere dann, wenn du die Partie unterbrechen und später über „Spielstand laden“ fortsetzen möchtest.",
						"Ein eindeutiger Spielname hilft dir, den richtigen Spielstand wiederzufinden. Über das Spielmenü kannst du auch dieses Tutorial jederzeit erneut öffnen.",
					],
				},
			],
		},
		{
			id: "custom-rule-set",
			title: "4. Eigenes Regelwerk erstellen",
			sections: [
				{
					id: "create-rule-set",
					title: "4.1 Regelwerk anlegen",
					paragraphs: [
						"Öffne auf der Startseite „Szenarien verwalten“ und wähle „Erstellen“. Gib deinem Regelwerk einen eindeutigen Namen.",
						"Wenn du auf einem vorhandenen Regelwerk aufbauen möchtest, kannst du dieses über seine weiteren Aktionen duplizieren und anschließend die Kopie bearbeiten.",
					],
				},
				{
					id: "define-teams-statuses",
					title: "4.2 Teams und Zustände festlegen",
					paragraphs: [
						"Lege im Bereich „Teams“ die Gruppen an, denen du deine Rollen zuordnen möchtest. Verwende gut unterscheidbare Namen und bei Bedarf Farben.",
						"Im Bereich „Zustände“ definierst du die Status, die während einer Partie vergeben werden können. Lege die Standarddauer in Nächten fest. Der Wert 0 bedeutet hier eine unbegrenzte Dauer.",
						"Lege benötigte Zustände am besten vor den Rollenfähigkeiten an, damit du sie dort direkt auswählen kannst.",
					],
				},
				{
					id: "define-roles",
					title: "4.3 Rollen und Fähigkeiten anlegen",
					paragraphs: [
						"Füge im Bereich „Rollen“ deine Rollen hinzu und ordne sie den passenden Teams zu. Prüfe, welche Rollen einzigartig sein sollen.",
						"Lege die Reihenfolge für die erste Nacht und für die Nächte ab der zweiten Nacht fest. Berücksichtige dabei, welche Rollen vor anderen handeln müssen.",
						"Unter „Aktive Fähigkeiten“ legst du fest, ob eine Rolle töten oder wiederbeleben darf. Im separaten Bereich „Kann Zustände verteilen“ wählst du die Zustände aus, die sie vergeben darf. Wähle nur Fähigkeiten und Zustände aus, die eurem Regelwerk entsprechen.",
						"Mit einer Farbe und einem Rollensymbol kannst du Rollen leichter unterscheidbar machen. Prüfe beim Symbol die Vorschau im Editor.",
					],
				},
				{
					id: "check-rule-set",
					title: "4.4 Speichern und ausprobieren",
					paragraphs: [
						"Speichere deine Änderungen über die Speicherfunktionen des Editors. Prüfe dabei, ob du das bearbeitete Regelwerk aktualisieren oder eine neue Kopie speichern möchtest.",
						"Erstelle anschließend unter „Neues Spiel“ eine Probepartie mit deinem Regelwerk. Kontrolliere die Rollenverteilung, die Nachtliste für die erste und eine spätere Nacht sowie die verfügbaren Aktionen und Zustände.",
						"Besondere Regeln, die sich nicht mit den vorhandenen Feldern abbilden lassen, leitest du selbst. Ein angelegtes Regelwerk ersetzt nicht die gemeinsame Kenntnis eurer Spielregeln.",
					],
				},
			],
		},
	],
};
