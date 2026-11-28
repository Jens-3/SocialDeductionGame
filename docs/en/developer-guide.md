# Developer Guide

## 1. Purpose and Scope

This guide describes how to set up the development environment, the mandatory
architecture rules, typical development workflows, and the build, release, and
test procedures.

Other information is intentionally kept in separate documents:

- [User Guide](user-guide.md): operation and visible app behavior;
- [Module Overview](module-overview.md): responsibilities of the source
  modules, central contracts, and data flows;
- [Project overview](../../README.md): brief overview and quick start.

Changes to user-facing workflows are documented in the User Guide. New
modules, moved responsibilities, and cross-layer data flows are added to the
Module Overview.

## 2. Architecture Rules

The project uses TypeScript in strict mode. Domain functions are imported
directly from their responsible module; there is no central barrel file.

The layers may depend on one another only in the intended directions:

- `shared` does not import any other project layer.
- `domain` uses only Domain modules and `shared`.
- `serialization` may use `domain` and `shared`, but no runtime, Storage,
  Application, or GUI APIs.
- `persistence` uses Domain, Serialization, and its own ports, but neither
  Application nor concrete adapters.
- `application` coordinates Domain and Persistence contracts. It imports
  neither GUI nor concrete Storage, Platform, or Capacitor adapters.
- Modules under `application/internal` are private. Other layers import only
  public modules directly under `application` or its ports.
- Across layer boundaries, `gui` accesses only public Application modules and
  domain-neutral helpers from `shared`.
- `storage` implements file ports from `persistence/ports` and image and
  settings ports from `application/ports`.
- `platform` implements designated technical ports from Domain or Application
  and does not create Application services.
- Only `src/bootstrapApplication.tsx` may select and wire the GUI, Application,
  and concrete adapters together; `src/main.tsx` only starts this bootstrap.

Public use-case contracts reside in `*UseCaseContracts.ts`. The `*UseCases.ts`
facades re-export these contracts and their respective internal factory.
Internal implementations import the contract module rather than their own
facade, preventing cycles between contracts and wiring.

The architecture rules are enforced by
`tests/architectureBoundaries.test.ts` and
`tests/applicationContracts.test.ts`:

```powershell
pnpm run architecture:check
```

Changes to Serialization are additionally checked against the format, codec,
import, export, and repair contracts:

```powershell
pnpm run serialization:check
```

## 3. Development Environment

### 3.1 Prerequisites

Development requires Node.js `^26.13.1`.
The project uses pnpm `12.23.0`; `package.json` pins this version in the `packageManager` field.
`pnpm-lock.yaml` is the authoritative lockfile.

Dependencies and development tools are installed locally in the project:

```powershell
pnpm install
pnpm add <package>
pnpm add --save-dev <package>
```

Global installations of React, Vite, TypeScript, ESLint, Biome, Vitest, or
their plugins are not required. The project scripts use the locally pinned
versions.

### 3.2 Web Development

```powershell
pnpm run dev
```

Vite binds to `127.0.0.1`; the default address is
`http://127.0.0.1:5173/`.
If `dev-data/library.json` is missing, startup automatically copies it from
`app-seed`. An existing development library, including its temporary recovery
and backup files, can be reset selectively:

```powershell
pnpm run dev --reset-library
```

Saved games, templates, and other development data are retained.

Create the production build with:

```powershell
pnpm run build
```

This command checks the GUI types, creates `dist`, and copies the Capacitor
seed data. It creates neither an APK nor an AAB.

## 4. Development Conventions

### 4.1 IDs and References

Regular domain IDs generally follow this pattern:

```text
^[a-z][a-z0-9_]*$
```

The prefixes identify the area of the ID:

| Prefix | Meaning |
| --- | --- |
| `t_` | Team |
| `r_` | Role |
| `p_` | Player |
| `d_` | Status definition |
| `s_` | Status instance |
| `game_` | Game |
| `template_` | Template |
| `log_` | Log entry |
| `ruleset_` | Rule set |
| `x_` | Explicitly generic area |

`t_unknown` is reserved for the system team. `p_empty` is a placeholder that
may occur multiple times in `seatOrder` and must not be a real `Player` ID.
Display names and internal file names are not used as reference keys.

Status definitions and status instances have separate IDs. Multiple instances
may refer to the same definition.

### 4.2 Names and Languages

The `name` field remains mandatory for rule sets, teams, roles, players, and
status definitions. Optional translations reside in `names` and use language
or regional codes as keys.

Domain functions receive the desired language explicitly. Global configuration
and stored settings are not imported into Domain. New GUI text is added to the
typed catalog in `src/gui/i18n/messages.ts` and supplied by every locale
module. Key order is checked automatically.

### 4.3 State Changes

Regular editing, seating, time, and assignment functions usually return a new
`GameState`. The caller adopts the return value:

```ts
const result = editPlayer(game, {
  playerId: "p_player1",
  name: "Erika",
});

game = result.game;
```

Repair functions and player actions may modify the supplied state in a
controlled manner. The respective contract must be unambiguous in the type,
module, and tests. Read-only presentation and localization functions do not
mutate their inputs.

### 4.4 Errors, Warnings, and Recovery

- Programming errors and invalid input structures cause exceptions.
- Expected domain conflicts are returned as typed results or warnings.
- Technical errors are translated at the layer boundary; GUI code does not
  evaluate Storage or Serialization exceptions directly.
- A canceled import or export is not a technical error.
- Repairs must be idempotent and must not modify valid data unnecessarily.
- A failed write operation must neither appear as successful nor mark a stale
  session state as saved.

## 5. Typical Development Workflows

### 5.1 Adding Domain Functionality

1. Determine responsibility using the Module Overview.
2. Implement the domain rule in Domain or Application.
3. Publish public types only in the responsible layer.
4. Test the standard case, edge cases, warnings, and mutation contract.
5. Update the User Guide for visible behavior.
6. Update the Module Overview for new modules or data flows.

### 5.2 Changing a Persistent Field or Document Format

A persistent field is not added only to the Domain model. The draft, decoder,
validation, repair, export, version handling, and round-trip tests must all be
checked. External JSON values must never be cast directly to Domain objects.

An incompatible format change requires a new schema version with an
unambiguous version check. Golden files are reviewed deliberately and are not
rewritten incidentally by formatters or tests.

Run at least the following afterward:

```powershell
pnpm run serialization:check
pnpm run check
pnpm run build
```

### 5.3 Changing Localization

Add new message keys to the message contract first and then to the locale
modules. Maintain canonical order with:

```powershell
pnpm run i18n:order
pnpm run i18n:order:check
```

Language variants inherit their base language and store only differing values.
`pnpm run i18n:compact` removes identical overrides, including plural messages.
`i18n:order:check` also rejects redundant overrides.

`emoji.results` uses the app's plural rules and number formatting.

#### Emoji data generator

Run `pnpm run emoji:build` after updating `emoji-picker-react` or `emojibase-data`.
The generator combines German and English search dictionaries, removes duplicate
terms, and places the English display name last in each emoji's search-name list.
It updates exactly two files under `src/gui/emojiPicker/`:

- `shared-emojis.json`: shared inventory, bilingual search terms and English names.
- `de-names.json`: German display-name overrides.

Both files remain compact JSON with LF line endings and a final newline.
Each output is generated in memory and compared with its existing contents.
Unchanged files are reported separately and are not rewritten.
The picker dynamically imports the inventory on first opening and German names
only when German is selected. Other GUI languages reuse English emoji names.
Vite emits separate data chunks; the APK and PWA use those build assets rather
than copying the source JSON from `public`. PWA precaching makes the chunks
available offline; importing and evaluating them remains deferred. Imported
modules remain in the module cache; language changes discard assembled locale
configurations while keeping the common inventory.

All picker controls and category labels are maintained separately under
`emoji.*` in `src/gui/i18n/`. Variants inherit their base language, with English
fallbacks for missing translations. The emoji generator neither reads nor
writes these GUI translations. Edit them directly in the locale modules.
`emojibase-data` is a development dependency used during generation. Its license
is included for attribution of the shipped data; it is not another picker.

### 5.4 Development Data

`dev-data` is intended exclusively for local development. Production data
comes from `app-seed`. Its manifest explicitly lists all data and image
resources to be shipped; unlisted or missing files cause the build to fail. The
web development server creates `dev-data` when required and supplements
missing seed data from it without overwriting existing development data.

## 6. Capacitor and Android

### 6.1 Prerequisites and Synchronization

The app uses Capacitor 8. `capacitor.config.ts` defines the package ID
`io.github.jens_3.socialdeductiongame` and `dist` as the web output. The native
project resides under `android`.

Command-line builds require:

- Android SDK and build tools;
- `sdk.dir` in `android/local.properties`;
- a complete JDK `^21.0.10`;
- `JAVA_HOME` pointing to this JDK;
- `java`, `javac`, `keytool`, and `jarsigner` in `PATH`;
- additionally, `adb` and `emulator` in `PATH` for emulator runs.

Synchronize the native project after changes to web code or Capacitor plugins:

```powershell
pnpm run android:sync
pnpm run android:open
```

`android:sync` runs the web build first. Platform plugins are accessed only in
`src/platform` or `src/storage`; Application and GUI use their ports.

### 6.2 Development Start on an Emulator

```powershell
.\dev-start-android.ps1
```

The script builds and synchronizes the app, then checks third-party licenses, starts
the `Pixel_8` AVD if necessary, waits for it to finish booting, and installs the
app. Select a different AVD as follows:

```powershell
.\dev-start-android.ps1 -EmulatorName Pixel_10_Pro
```

Existing app data is retained by default. To test with the seed data, you can
deliberately clear the app's private storage:

```powershell
.\dev-start-android.ps1 -ResetAppData
```

This option deletes all games, templates, and settings created in the app.

After changing npm or Android runtime dependencies, update the license data
separately:

This also applies to data sources such as the development dependency
`emojibase-data`, whose generated data is shipped with the app. The license
generator explicitly includes these packages through `shippedDataPackages`.

Workbox modules installed through `vite-plugin-pwa` and `workbox-build` whose
code is embedded in the PWA service worker also belong in both
`THIRD_PARTY_LICENSES` files. `scripts/helpers/license_runtime_packages.mjs` selects
`workbox-core`, `workbox-precaching`, `workbox-routing`, and `workbox-strategies`;
their license and notice files and package metadata use the same processing as
other npm components. `workbox-build` itself remains excluded as a build-only
tool. Review the selection when changing the service worker configuration in
`vite.config.mts`. The shared license dialog displays the notices offline;
a separate PWA license file is unnecessary.

```powershell
pnpm licenses:update
pnpm run licenses:generate
```

`licenses:update` downloads Maven POMs, including parent POMs, and refreshes the
versioned checksum manifest in `scripts/license-metadata/maven/`. Only this mode
uses the network. Generation and verification run offline with local POMs and
an installed Gradle distribution and dependency cache. Missing or damaged data
causes an error. Updating metadata does not change the license output files.

Normal development startup and `pnpm run licenses:check` do not modify
`THIRD_PARTY_LICENSES.txt`.

### 6.3 Native Seed Data and Resources

The production build copies only the files listed in
`app-seed/manifest.json`. Mutable data files are copied to the app's private
storage on the first native start and are not reapplied later. Immutable image
resources remain in the bundle.

Launcher icons are Android resources under
`android/app/src/main/res/mipmap-*`. Sources and reproducible generation
scripts reside under `dev-data/assets/icons`. Generated resources are not
edited individually by hand.

### 6.4 Signed Release

The upload signature is configured outside the repository in the user-specific
Gradle configuration:

```properties
socialDeductionUploadStoreFile=<absolute-keystore-path>
socialDeductionUploadStorePassword=<store-password>
socialDeductionUploadKeyAlias=<key-alias>
socialDeductionUploadKeyPassword=<key-password>
```

The keystore and passwords must not enter the repository. Run the complete
release with:

```powershell
.\build-release-android.ps1
```

The script first queries Gradle's effective signing mode through
`:app:releaseSigningStatus`, including user and environment properties, and pins
that requirement for subsequent Gradle invocations. When `signedRelease=false`,
it explicitly warns about unsigned release files and adds `-unsigned` to their
filenames. If Gradle requires signing, missing signing settings or missing or
invalid signatures abort the build; there is no automatic fallback to unsigned releases.

The script checks the lockfile, builds and
synchronizes the web app with Android, then checks quality, licenses, and test
coverage. It cleans the Android build outputs, runs Android Lint, builds
the artifacts, and checks their presence, nonzero size, and release signatures.
Only then does it clear `release-artifacts`. If files are temporarily locked,
it retries deletion up to five times at one-second intervals. Once the directory
is confirmed empty, it moves the three artifacts there and checks them again.
Only after successful transfer does it clean the temporary Android build outputs.
Previous release artifacts remain available until the build and signature checks
have succeeded. On success, `release-artifacts` contains exactly:

- `app-debug.apk`;
- `social-deduction-game-<Version>.apk`;
- `social-deduction-game-<Version>.aab`.

The AAB is intended for Google Play and the release APK for direct
distribution. The script prints the SHA-256 hash and size of each artifact.

### 6.5 Instrumented Release Smoke Test

```powershell
.\test-release-android.ps1
```

By default, the test builds a complete release and runs `releaseSmoke` on the
existing `Pixel_8` AVD. A different AVD can be specified:

```powershell
.\test-release-android.ps1 -EmulatorNames Pixel_10_Pro
```

The script detects both `<version>.apk` and `<version>-unsigned.apk`. If both
exist, select one with `-ReleaseApkPath`. Unsigned APKs are installed using a
temporary copy signed with a test key; the release artifact remains unchanged.
The instrumented `releaseSmoke` variant uses the debug key. The temporary copy
and test key are removed after the test.

Instrumentation runs only `ReleaseSmokeTest`. `MemoryScenarioTest` requires
the separate memory measurement workflow with prepared data.

The emulators run ephemerally and read-only, with the emulator window visible
by default. Reports reside
under `android/app/build/reports/release-smoke/<AVD-Name>/index.html`.
`-SkipBuild` is permitted only if an up-to-date, synchronized release build
already exists in the same working state.

The smoke APKs are built before starting the emulator, including with `-SkipBuild`,
so test dependency resolution failures are detected early. The Gradle configuration
cache is disabled for the smoke build and instrumentation to expose dependency
errors directly. If Gradle dependency metadata cannot be read (for example,
`espresso-core/.../descriptor.bin`), ask Gradle to revalidate dependencies:

```powershell
.\test-release-android.ps1 -SkipBuild -RefreshDependencies
```

`-RefreshDependencies` applies to the smoke build and requires network access to
the Maven repositories. It does not delete the global Gradle cache.
If the same `descriptor.bin` read error persists, stop Gradle with
`.\android\gradlew.bat --stop` and rename only the file identified in the error
to a backup name (for example, `descriptor.bin.corrupt-<timestamp>`). Then rerun
the command above so Gradle recreates the missing metadata entry.
A subsequent POM error such as “Content is not allowed in prolog” can indicate
corrupt `.pom` files under
`caches/modules-2/files-2.1/<group>/<module>/<version>` as well. With Gradle
stopped, also back up individually confirmed corrupt files (for example, files
containing only null bytes) and retry the download.

## 7. Quality Assurance

The complete project check is:

```powershell
pnpm run check
```

It performs the following steps in order:

1. TypeScript checks for source code, GUI, and tests;
2. key-order checks for all GUI localizations;
3. Biome checks;
4. ESLint checks;
5. the complete Vitest suite;
6. npm and Android third-party license checks.

The license check resolves Android artifacts through Gradle. Consequently, the
complete check requires not only Node.js and pnpm but also the JDK and SDK
configuration described in section 6.1.

Individual checks:

```powershell
pnpm run typecheck
pnpm run i18n:order:check
pnpm run biome:check
pnpm run lint
pnpm test
pnpm run test:watch
pnpm run licenses:check
```

Before completing a change, run at least `pnpm run check` and
`pnpm run build`. For documentation-only changes, the documentation lint is
sufficient as long as no project configuration or generated file was touched.

## 8. Tests

The tests under `tests` mirror the Domain and Application modules.
`tests/fixtures.ts` creates small, consistent rule sets and reproducible saved
games.

New or changed logic covers the following as appropriate for its contract:

- the successful standard case and relevant variants;
- missing references and ID collisions;
- warnings, expected errors, and unexpected errors;
- mutation or immutability;
- round trips for persistent fields;
- schema versions and invalid document types;
- idempotence of repairs;
- missing optional adapter capabilities.

Storage tests work in temporary directories and modify neither `dev-data` nor
a real development library. Where possible, import and export tests also check
the file name, bytes, and cancellation behavior.

---

**Navigation:**
[Project overview](../../README.md) | [User Guide](user-guide.md) | Developer Guide | [Module Overview](module-overview.md)
