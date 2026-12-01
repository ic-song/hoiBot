param(
    [Parameter(Mandatory = $true)][string]$AdbExe,
    [Parameter(Mandatory = $true)][string]$Device,
    [Parameter(Mandatory = $true)][string]$MainSource
)

$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = New-Object Text.UTF8Encoding($false)
$OutputEncoding = [Console]::OutputEncoding

# Scope every transport call to the device selected by 03.
function Invoke-HoiCouponAdb([string]$Step, [string[]]$Arguments) {
    $ErrorActionPreference = 'Continue'
    $output = @(& $AdbExe -s $Device @Arguments 2>&1 | ForEach-Object { "$_" })
    if ($LASTEXITCODE -ne 0) { throw "ADB failed during $Step." }
    return $output
}

# Read only the digest, never the catalogue contents.
function Get-HoiCouponRemoteHash([string]$Path) {
    $probe = "if [ -f '$Path' ]; then sha256sum '$Path'; elif [ -e '$Path' ]; then echo HOI_COUPON_INVALID; else echo HOI_COUPON_MISSING; fi"
    $result = ((Invoke-HoiCouponAdb 'remote digest check' @('shell', $probe)) -join [Environment]::NewLine).Trim()
    if ($result -ceq 'HOI_COUPON_MISSING') { return $null }
    if ($result -match '^([a-fA-F0-9]{64})[ \t]+[^\r\n]+$') { return $Matches[1].ToLowerInvariant() }
    throw 'Remote coupon path or digest output is invalid.'
}

# Use the same pinned file name and verification rules that Main uses.
function Get-HoiCouponSettings([string]$Path) {
    $text = [IO.File]::ReadAllText((Resolve-Path -LiteralPath $Path).ProviderPath, (New-Object Text.UTF8Encoding($false, $true)))
    $section = [regex]::Match($text, '(?ms)^    supportCoupon: \{(.*?)^    \},')
    $file = [regex]::Match($section.Groups[1].Value, 'fileName: "(hoi-coupons-[A-Za-z0-9-]+\.json)"').Groups[1].Value
    $bytes = [regex]::Match($section.Groups[1].Value, 'fileBytes: ([0-9]+)').Groups[1].Value
    $hash = [regex]::Match($section.Groups[1].Value, 'hash: "([a-f0-9]{64})"').Groups[1].Value
    $root = [regex]::Match($section.Groups[1].Value, 'privateRoots: \{ production: "(/sdcard/[\p{L}\p{N}_-]+/)"').Groups[1].Value
    $stage = [regex]::Match($section.Groups[1].Value, 'productionStageFile: "(/sdcard/hoibot-private-stage/hoi-coupons-[A-Za-z0-9-]+\.json)"').Groups[1].Value
    if (!$file -or !$bytes -or !$hash -or !$root -or !$stage -or !$stage.EndsWith('/' + $file, [StringComparison]::Ordinal)) {
        throw 'Main coupon deployment settings are missing or invalid.'
    }
    return @{ File = $file; Bytes = [long]$bytes; Hash = $hash; Target = $root + $file; Stage = $stage }
}

$temporary = $null
try {
    if ($Device -notmatch '^[A-Za-z0-9][A-Za-z0-9_.:-]*$' -or $Device -eq 'auto') { throw 'Verified ADB device is required.' }
    $cfg = Get-HoiCouponSettings $MainSource
    $installed = Get-HoiCouponRemoteHash $cfg.Target
    if ($null -ne $installed) {
        if ($installed -cne $cfg.Hash) { throw 'The installed coupon catalogue does not match Main. It was preserved.' }
        Write-Host '[OK] Coupon catalogue already installed.'
        exit 0
    }

    if ((Get-HoiCouponRemoteHash $cfg.Stage) -ceq $cfg.Hash) {
        Write-Host '[OK] Coupon original already staged for the admin install command.'
        exit 0
    }

    $candidate = $env:HOIBOT_COUPON_SOURCE
    if (!$candidate) { $candidate = Join-Path (Join-Path $env:USERPROFILE 'Downloads') $cfg.File }
    if (!(Test-Path -LiteralPath $candidate -PathType Leaf)) {
        throw "Coupon original not found on this Windows PC. Put $($cfg.File) in Downloads or set HOIBOT_COUPON_SOURCE."
    }
    $source = Get-Item -LiteralPath $candidate
    if ($source.Length -ne $cfg.Bytes -or (Get-FileHash -LiteralPath $source.FullName -Algorithm SHA256).Hash.ToLowerInvariant() -cne $cfg.Hash) {
        throw 'Windows coupon original does not match the pinned size and SHA-256.'
    }

    $directory = $cfg.Stage.Substring(0, $cfg.Stage.LastIndexOf('/'))
    $null = Invoke-HoiCouponAdb 'staging directory creation' @('shell', "mkdir -p '$directory'")
    $temporary = $cfg.Stage + '.upload-' + [guid]::NewGuid().ToString('N')
    $null = Invoke-HoiCouponAdb 'coupon upload' @('push', $source.FullName, $temporary)
    if ((Get-HoiCouponRemoteHash $temporary) -cne $cfg.Hash) { throw 'Uploaded coupon original SHA-256 differs.' }
    $null = Invoke-HoiCouponAdb 'staged file publication' @('shell', "mv '$temporary' '$($cfg.Stage)'")
    if ((Get-HoiCouponRemoteHash $cfg.Stage) -cne $cfg.Hash) { throw 'Published coupon original SHA-256 differs.' }
    $temporary = $null
    Write-Host '[OK] Coupon original staged for the admin install command.'
    exit 0
} catch {
    Write-Host ('[FAIL] ' + $_.Exception.Message)
    exit 1
} finally {
    if ($temporary) {
        try { $null = Invoke-HoiCouponAdb 'temporary upload cleanup' @('shell', "rm -f '$temporary'") }
        catch { Write-Warning 'Could not remove the temporary coupon upload.' }
    }
}
