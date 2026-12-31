# Developer PC only. No Android connection or game data is needed.
[CmdletBinding()]
param(
    [string]$RhinoJar = $env:HOIBOT_RHINO_JAR
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$version = '1.7.15'
$expected = '2427FDCBC149CA0A25CCFBB7C71B01F39AD42708773A47816CD2342861766B63'

# Check both the downloaded artifact and a locally provided offline copy.
function Assert-HoiRhinoJar([string]$Path) {
    $hash = [Security.Cryptography.SHA256]::Create()
    try {
        $bytes = [IO.File]::ReadAllBytes((Resolve-Path -LiteralPath $Path).ProviderPath)
        $actual = [BitConverter]::ToString($hash.ComputeHash($bytes)).Replace('-', '')
    } finally { $hash.Dispose() }
    if ($actual -ne $expected) {
        throw "Rhino $version JAR checksum mismatch: $Path"
    }
}

try {
    $java = (Get-Command java.exe -CommandType Application -ErrorAction Stop | Select-Object -First 1).Source
    if (-not $RhinoJar) {
        $cache = Join-Path $env:LOCALAPPDATA 'hoiBot\Rhino'
        $RhinoJar = Join-Path $cache "rhino-$version.jar"
        if (-not (Test-Path -LiteralPath $RhinoJar -PathType Leaf)) {
            [IO.Directory]::CreateDirectory($cache) | Out-Null
            $part = Join-Path $cache ([guid]::NewGuid().ToString() + '.part')
            try {
                $uri = "https://repo.maven.apache.org/maven2/org/mozilla/rhino/$version/rhino-$version.jar"
                Invoke-WebRequest -UseBasicParsing -Uri $uri -OutFile $part -TimeoutSec 60
                Assert-HoiRhinoJar $part
                Move-Item -LiteralPath $part -Destination $RhinoJar
            } finally {
                if (Test-Path -LiteralPath $part) { Remove-Item -LiteralPath $part }
            }
        }
    }
    Assert-HoiRhinoJar $RhinoJar
    $checker = Join-Path $PSScriptRoot 'check_rhino_compat.js'
    & $java '-Dfile.encoding=UTF-8' '-Xmx1024m' -cp $RhinoJar org.mozilla.javascript.tools.shell.Main -version 200 -opt -1 -encoding UTF-8 $checker $root
    if ($LASTEXITCODE -ne 0) { throw "Rhino compatibility check failed (exit $LASTEXITCODE)." }
} catch {
    [Console]::Error.WriteLine("[FAIL] " + $_.Exception.Message)
    exit 1
}
exit 0
