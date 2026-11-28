# Social Deduction Game

Eine vollständig offline nutzbare Smartphone-App, die Spielleitungen bei
Social-Deduction-Spielen wie *Werwölfe* oder *Mafia* unterstützt.

**Rechtlicher Hinweis:** Diese App ist ein unabhängiges, inoffizielles
Hilfswerkzeug und steht in keiner geschäftlichen, organisatorischen oder
rechtlichen Verbindung zu den Urhebern, Verlagen oder Rechteinhabern von
*Werwölfe* oder *Mafia*. Die genannten Namen und Marken werden ausschließlich
verwendet, um die von der App unterstützten Spiele und deren Kompatibilität
zu beschreiben. Etwaige Marken- und sonstige Schutzrechte verbleiben bei
den jeweiligen Rechteinhabern.

Die App bietet insbesondere:

- eine Übersicht über Rollen und Lebensstatus aller Spieler;
- eine Vollbildansicht, in der jedem Spieler ausschließlich seine eigene
  Rolle gezeigt werden kann;
- die Reihenfolge der Rollen und Aktionen während der Nachtphase;
- die Verwaltung von Regelwerken, Vorlagen und Spielständen.

## 📚 Dokumentation

Alle ausführlichen Handbücher befinden sich im Verzeichnis `docs`:

- [Benutzerhandbuch](./docs/de/benutzerhandbuch.md) – Bedienung und sichtbares
  Verhalten;
- [Entwicklerhandbuch](./docs/de/entwicklerhandbuch.md) – Entwicklungsumgebung,
  Architekturregeln, Build und Tests;
- [Modulübersicht](./docs/de/moduluebersicht.md) – Module, Verträge und technische
  Datenflüsse.

## Projektstruktur

- `src/` enthält den App-Code.
- `dev-data/` enthält simulierte interne App-Daten für die lokale Entwicklung.
- `app-seed/` enthält die mit der App ausgelieferten Startdaten.
- `tests/` enthält die automatisierten Tests.
- `scripts/` enthält die direkt aufrufbaren Skripte für Entwicklung, CI und Wartung.
- `scripts/helpers/` enthält ausschließlich interne Hilfsmodule und Hilfsskripte.
  Skripte mit eigenem CLI-Aufruf bleiben in `scripts/`, auch wenn andere Skripte sie verwenden.

## Entwicklung

### Voraussetzungen

- Node.js `^26.13.1`;
- pnpm `12.23.0`.

Abhängigkeiten installieren:

```powershell
pnpm install
```

### Web-App

Entwicklungsserver starten:

```powershell
pnpm run dev
```

Die App ist anschließend unter `http://127.0.0.1:5173/` erreichbar.
Änderungen am Quellcode werden automatisch übernommen.
Bei jedem Start werden fehlende Startdaten aus `app-seed/` nach `dev-data/`
kopiert; vorhandene Entwicklungsdaten bleiben dabei unverändert. Die Library
kann gezielt auf den mitgelieferten Ausgangszustand zurückgesetzt werden:

```powershell
pnpm run dev --reset-library
```

Dabei bleiben Spielstände, Vorlagen und andere Entwicklungsdaten erhalten.

Produktions-Build erzeugen:

```powershell
pnpm run build
```

Der Befehl prüft den TypeScript-Code der GUI, erzeugt die Web-App unter
`dist/` und kopiert die mit der App ausgelieferten Startdaten.

### Android

Die App automatisiert in einem Emulator bauen und starten:

```powershell
.\dev-start-android.ps1
```

Dafür werden Android Studio mit Android SDK sowie `adb` und `emulator.exe`
im `PATH` benötigt. Das Skript baut und synchronisiert die App, prüft danach
die Drittanbieter-Lizenzen, startet standardmäßig den Emulator `Pixel_8` und
installiert die Debug-App.

Einen anderen vorhandenen Android-Emulator auswählen:

```powershell
.\dev-start-android.ps1 -EmulatorName <AVD-Name>
```

Mit `-ResetAppData` werden vor dem Start zusätzlich die vorhandenen App-Daten
gelöscht.

Alternativ kann das Android-Projekt synchronisiert und in Android Studio
geöffnet werden:

```powershell
pnpm run android:sync
pnpm run android:open
```

## Qualitätssicherung

Alle Qualitätsprüfungen ausführen:

```powershell
pnpm run check
```

Einzelne Prüfungen:

```powershell
pnpm run typecheck
pnpm run biome:check
pnpm run lint
pnpm test
pnpm run test:watch
```

### Installierbare Web-App (PWA)

Die Android-App und die PWA verwenden dieselbe Oberfläche und Spiellogik.
Die PWA kann auch auf iPhones über Safari zum Home-Bildschirm hinzugefügt werden.

```powershell
pnpm run pwa:build
pnpm run pwa:preview
```

Die Vorschau ist unter `http://127.0.0.1:4173/` erreichbar. Für die
Veröffentlichung den vollständigen Inhalt von `dist/` auf einem statischen
HTTPS-Webserver bereitstellen. Das Hosting benötigt keinen App-Server.
Der PWA-Build kopiert die Startdaten automatisch, bevor der Offline-Cache
angelegt wird.

Die veröffentlichte App speichert Spiele, Vorlagen und die Library lokal in
IndexedDB. Einstellungen liegen im lokalen Browser-Speicher. Der erste Besuch
benötigt Internet, bis der Service Worker alle App-Dateien, Sprachdateien und
Startdaten zwischengespeichert hat. Danach ist die App offline nutzbar.
Downloads ermöglichen den JSON-Export auch in Safari. Ein Browser kann den
Download starten, aber dessen endgültige Speicherung nicht bestätigen.

Browserdaten gehören zur jeweiligen Website-Adresse und zum Browserprofil.
Das Löschen der Website-Daten entfernt auch die Spielstände. Wichtige Daten
regelmäßig als JSON exportieren. Entwicklungsdaten unter `dev-data/` werden
nicht automatisch in die PWA übernommen.

Neue Versionen werden ohne erzwungenes Neuladen eines laufenden Spiels
installiert. Alle Fenster der App schließen und erneut öffnen, um eine
wartende Version zu aktivieren.

`pnpm run dev` verwendet weiterhin den lokalen Entwicklungsserver und
`dev-data/`. `pnpm run android:sync` baut ohne Service Worker; vor jedem
Plattformwechsel den passenden Build ausführen, da beide `dist/` verwenden.
Für die abschließende Prüfung von Installation, Dateiauswahl, Export und
Offline-Start ein echtes iPhone mit Safari verwenden. Native Funktionen wie
Orientierungssperre und Haptik stehen in der PWA derzeit nicht zur Verfügung.



### PWA auf GitHub Pages veröffentlichen

Android und PWA bleiben im selben Repository. Der Workflow
`.github/workflows/privacy-pages.yml` baut die PWA und veröffentlicht ausschließlich
`dist-site/`. Er läuft bei Änderungen am Standardbranch sowie manuell über
**Actions → Publish Website and PWA → Run workflow** auf dem Standardbranch.

1. Die Projektdateien einschließlich `.github/workflows/privacy-pages.yml`,
   `public/`, `app-seed/` und `pnpm-lock.yaml` ins GitHub-Repository übertragen.
2. Unter **Settings → Pages → Build and deployment → Source** die Option
   **GitHub Actions** auswählen.
3. Den Workflow ausführen. Die fertige HTTPS-Adresse erscheint unter
   **Settings → Pages** und im Deployment des Workflows.

Der Workflow übernimmt den Website-Pfad automatisch aus GitHub Pages.
Die Projektseite ist nach der Veröffentlichung unter
`https://jens-3.github.io/SocialDeductionGame/` erreichbar.
Für einen lokalen Test eines Unterordners kann vor `pnpm run pwa:build`
`$env:SDG_PWA_BASE_PATH = "/REPOSITORY/"` gesetzt werden. Anschließend mit
`Remove-Item Env:SDG_PWA_BASE_PATH` entfernen und für die normale lokale Vorschau
neu bauen. Android-Builds verwenden unabhängig davon immer den Root-Pfad.

GitHub Pages benötigt für öffentliche Repositorys keinen kostenpflichtigen
GitHub-Tarif. Die Pages-Adresse ersetzt den temporären Cloudflare-Tunnel; der
Windows-PC muss für den Zugriff auf die veröffentlichte PWA nicht laufen.

### Installationswebsite

Die schlanke Installationsseite liegt als HTML und CSS unter `website/`.
Der Pages-Workflow baut und veröffentlicht jetzt Homepage, PWA unter `app/`
und die bisherigen rechtlichen Hinweise unter `legal/` gemeinsam.

```powershell
pnpm run website:build
pnpm run website:preview
```

Die lokale Website-Vorschau läuft unter `http://127.0.0.1:4174/`, die PWA
unter `http://127.0.0.1:4174/app/`. Die vollständige Hosting-Ausgabe liegt
in `dist-site/`; sie ist in `.gitignore` ausgeschlossen. Auf GitHub wird
sie nur als Pages-Artefakt veröffentlicht und nicht ins Repository geschrieben.

Nach der Veröffentlichung liegt die Homepage unter
`https://jens-3.github.io/SocialDeductionGame/`, die PWA unter
`https://jens-3.github.io/SocialDeductionGame/app/`.
Die Installationsanleitungen müssen auf der geöffneten PWA-Seite ausgeführt
werden, damit die App und nicht die Homepage installiert wird.

Unbekannte Seitenpfade liefern in Entwicklung und lokaler Vorschau HTTP 404
mit einer Fehlerseite und einem Link zur Startseite. Unbekannte API-Pfade
liefern unabhängig vom `Accept`-Header eine JSON-Antwort mit HTTP 404.
Der Website-Build enthält für GitHub Pages eine eigene `404.html`.
GitHub Pages ist ein statischer Host und liefert für unbekannte API-Pfade
diese HTML-Fehlerseite; JSON-API-Antworten erfordern einen Anwendungsserver.
Der Service Worker lädt offline nur den App-Einstieg (`app/` bzw.
`app/index.html`) aus dem Cache und ersetzt unbekannte Seiten nicht durch die App.

Der Website-Build baut die App mit dem Unterpfad `app/` und verwendet dabei
auch `dist/`. Für die separate PWA-Vorschau auf Port 4173 anschließend erneut
`pnpm run pwa:build` ausführen. Bereits auf der bisherigen Pages-Adresse
gespeicherte Browserdaten werden beim Wechsel zu `app/` weiterhin innerhalb
desselben Browserprofils und derselben Website-Domain verwendet. Eine zuvor
installierte PWA sollte über die neue App-Adresse erneut hinzugefügt werden.

## Lizenz

Copyright (C) 2026 Jens Aßmus

Diese Software ist ausschließlich unter der [GNU Affero General Public License, Version 3](./LICENSE) veröffentlicht. Die Gewährleistung ist ausgeschlossen.

SPDX-License-Identifier: `AGPL-3.0-only`

Die Lizenzhinweise der Produktionsabhängigkeiten, der Quellen ausgelieferter
Daten (wie `emojibase-data`) und der in den PWA-Service-Worker eingebetteten
Workbox-Module stehen in
[`THIRD_PARTY_LICENSES.txt`](./THIRD_PARTY_LICENSES.txt) und
[`THIRD_PARTY_LICENSES.html`](./THIRD_PARTY_LICENSES.html) und sind in der App
unter **Einstellungen → Über → Open-Source-Lizenzen** offline einsehbar.

Nach Änderungen an npm- oder Android-Abhängigkeiten wird die Datei neu erzeugt:

```powershell
pnpm licenses:update
pnpm run licenses:generate
```

Der Generator liest die installierten npm-Pakete, ermittelt die tatsächlich in
den Android-Release-Build aufgenommenen AAR- und JAR-Artefakte, prüft deren
Maven-POM-Lizenzangaben und übernimmt eingebettete Lizenz- und Hinweisdateien.
Die Workbox-Module `workbox-core`, `workbox-precaching`, `workbox-routing` und
`workbox-strategies` werden über `vite-plugin-pwa` und `workbox-build` aufgelöst
und einschließlich ihrer Lizenzdateien, Notices und Paketmetadaten erfasst.
`workbox-build` selbst und seine ausschließlich zum Bauen benötigten
Abhängigkeiten werden nicht aufgenommen. Bei Änderungen an der
Service-Worker-Konfiguration muss die Modulauswahl in
`scripts/helpers/license_runtime_packages.mjs` überprüft werden.
Nur `pnpm licenses:update` benötigt Netzwerkzugriff: Der Befehl aktualisiert
die Maven-POMs einschließlich Parent-POMs unter `scripts/license-metadata/maven/`.
POMs und Manifest mit Herkunft und SHA-256 gehören zum versionierten Quellstand
und zum F-Droid-Export. Die gespeicherten POMs haben LF-Zeilenenden.
`licenses:generate` und `licenses:check` prüfen die lokalen POM-Prüfsummen und
arbeiten offline mit der installierten Gradle-Distribution und `--offline`.
Fehlende Gradle-Abhängigkeiten oder Maven-Metadaten erfordern zuerst einen
Aktualisierungslauf; es gibt keinen automatischen Netzwerk-Rückfall.
`licenses:update` verändert die Lizenzübersichten nicht.
Rechteinhaber und Organisationsnamen müssen in `scripts/license-texts/templates.json`
ausdrücklich freigegeben sein. Unbekannte Namen führen zum Abbruch und müssen
vor einer manuellen Ergänzung geprüft werden; Downloads erweitern diese Listen nicht.
Vor dem Schreiben prüft der Aktualisierungslauf XML-Struktur, Modellversion
und Artefaktkoordinate. Unveränderte POMs werden nicht neu geschrieben;
fehlende oder lokal veränderte Dateien werden wiederhergestellt. Nicht mehr
benötigte, vom bisherigen Manifest verwaltete POMs werden entfernt. Benötigte
Parent-POMs und unbekannte Dateien bleiben erhalten. Erst nach erfolgreichen
Downloads und Prüfungen beginnt die Änderung des lokalen Datenstands.

Prüfen, ob die eingecheckte Datei aktuell ist:

```powershell
pnpm run licenses:check
```

## License

Copyright (C) 2026 Jens Aßmus

This program is free software: you can redistribute it and/or modify
it under the terms of the [GNU Affero General Public License, version 3](./LICENSE)
as published by the Free Software Foundation.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/agpl-3.0.html>.

---

**Navigation:**
Projektübersicht | [Benutzerhandbuch](./docs/de/benutzerhandbuch.md) | [Entwicklerhandbuch](./docs/de/entwicklerhandbuch.md) | [Modulübersicht](./docs/de/moduluebersicht.md)
