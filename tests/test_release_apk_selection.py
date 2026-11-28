"""Check signed/unsigned release selection without building or starting an AVD."""

from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest


PROJECT_ROOT = Path(__file__).resolve().parents[1]
POWERSHELL = shutil.which("pwsh") or shutil.which("powershell")


@unittest.skipUnless(POWERSHELL, "PowerShell is required")
class ReleaseApkSelectionTests(unittest.TestCase):
    def test_release_apk_selection(self):
        with tempfile.TemporaryDirectory(prefix="sdg-apk-selection-") as directory:
            root = Path(directory)
            runner = root / "check.ps1"
            runner.write_text(
                r"""param([string]$ScriptPath)
$ErrorActionPreference = 'Stop'
$tokens = $null
$errors = $null
$ast = [System.Management.Automation.Language.Parser]::ParseFile($ScriptPath, [ref]$tokens, [ref]$errors)
if ($errors.Count) { throw 'Script contains syntax errors.' }
$function = $ast.Find({ param($node)
    $node -is [System.Management.Automation.Language.FunctionDefinitionAst] -and
    $node.Name -eq 'Resolve-ReleaseApkPath'
}, $true)
. ([scriptblock]::Create($function.Extent.Text))
Set-Content -LiteralPath (Join-Path $PSScriptRoot 'package.json') -Value '{"version":"1.1.0"}'
$artifacts = New-Item -ItemType Directory -Path (Join-Path $PSScriptRoot 'release-artifacts')
$signed = Join-Path $artifacts.FullName 'social-deduction-game-1.1.0.apk'
$unsigned = Join-Path $artifacts.FullName 'social-deduction-game-1.1.0-unsigned.apk'
function Assert-SelectionFails([string]$Expected, [string]$ExplicitPath) {
    try { $null = Resolve-ReleaseApkPath -ProjectRoot $PSScriptRoot -ApkPath $ExplicitPath }
    catch {
        if ($_.Exception.Message -notlike "*$Expected*") { throw }
        return
    }
    throw 'Selection should have failed.'
}
Assert-SelectionFails 'Release-APK fehlt'
Set-Content -LiteralPath $unsigned -Value 'unsigned fixture'
if ((Resolve-ReleaseApkPath -ProjectRoot $PSScriptRoot) -ne $unsigned) { throw 'Unsigned APK not selected.' }
Set-Content -LiteralPath $signed -Value 'signed fixture'
Assert-SelectionFails 'Mehrere Release-APKs'
if ((Resolve-ReleaseApkPath -ProjectRoot $PSScriptRoot -ApkPath $unsigned) -ne $unsigned) { throw 'Explicit selection ignored.' }
Remove-Item -LiteralPath $unsigned
if ((Resolve-ReleaseApkPath -ProjectRoot $PSScriptRoot) -ne $signed) { throw 'Signed APK not selected.' }
Assert-SelectionFails 'Release-APK fehlt' $artifacts.FullName
Write-Output 'PASS: missing, unsigned, signed, ambiguous, explicit and directory inputs.'
""",
                encoding="utf-8-sig",
            )
            result = subprocess.run(
                [POWERSHELL, "-NoProfile", "-File", str(runner),
                 "-ScriptPath", str(PROJECT_ROOT / "test-release-android.ps1")],
                capture_output=True, text=True, timeout=30,
            )
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)


if __name__ == "__main__":
    unittest.main()
