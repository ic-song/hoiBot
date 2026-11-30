param([string]$RepoPath, [switch]$RunBackup)

$ErrorActionPreference = 'Stop'

# Execute Git and reject failed commands before any backup can start.
function Invoke-HoiBackupGit([string]$Root, [string[]]$Arguments) {
    $savedPreference = $ErrorActionPreference
    try {
        $ErrorActionPreference = 'Continue'
        $lines = @(& git -C $Root @Arguments 2>&1)
        $code = $LASTEXITCODE
    } finally { $ErrorActionPreference = $savedPreference }
    if ($code -ne 0) { throw ('Git 실패: ' + ($Arguments -join ' ') + "`n" + ($lines -join "`n")) }
    return ($lines -join "`n").Trim()
}

# Resolve the repository without changing the caller's working tree.
function Get-HoiBackupRepoRoot([string]$Root) {
    if (-not $Root) { throw '저장소 경로가 필요합니다.' }
    $rootPath = [IO.Path]::GetFullPath($Root).TrimEnd([char]92, [char]47)
    $actualRoot = Invoke-HoiBackupGit $rootPath @('rev-parse', '--show-toplevel')
    if (-not [IO.Path]::GetFullPath($actualRoot).Equals($rootPath, [StringComparison]::OrdinalIgnoreCase)) {
        throw '저장소 최상위 폴더에서만 실행할 수 있습니다.'
    }
    return $rootPath
}

# Update only clean hoi/prod branches that can advance without losing commits.
function Sync-HoiBackupSource([string]$Root) {
    $rootPath = Get-HoiBackupRepoRoot $Root
    $branch = Invoke-HoiBackupGit $rootPath @('branch', '--show-current')
    if ($branch -ne 'feature/hoi' -and $branch -ne 'feature/prod') {
        throw "feature/hoi 또는 feature/prod에서 실행하세요. 현재: $branch"
    }
    $dirty = Invoke-HoiBackupGit $rootPath @('status', '--porcelain=v1', '--untracked-files=all')
    if ($dirty) { throw '로컬 변경 파일이 있습니다. 변경 내용을 보존하고 중단합니다.' }
    $before = Invoke-HoiBackupGit $rootPath @('rev-parse', 'HEAD')
    Invoke-HoiBackupGit $rootPath @('fetch', 'origin', '+refs/heads/feature/prod:refs/remotes/origin/feature/prod') | Out-Null
    $target = Invoke-HoiBackupGit $rootPath @('rev-parse', 'origin/feature/prod')
    try {
        Invoke-HoiBackupGit $rootPath @('merge-base', '--is-ancestor', $before, $target) | Out-Null
    } catch { throw '운영에 반영되지 않은 커밋 또는 갈라진 이력이 있습니다. 덮어쓰지 않고 중단합니다.' }
    $currentBranch = Invoke-HoiBackupGit $rootPath @('branch', '--show-current')
    $currentHead = Invoke-HoiBackupGit $rootPath @('rev-parse', 'HEAD')
    $dirty = Invoke-HoiBackupGit $rootPath @('status', '--porcelain=v1', '--untracked-files=all')
    if ($currentBranch -ne $branch -or $currentHead -ne $before -or $dirty) {
        throw '최신화 중 로컬 상태가 바뀌어 중단합니다.'
    }
    Invoke-HoiBackupGit $rootPath @('-c', 'merge.autoStash=false', 'merge', '--ff-only', $target) | Out-Null
    $after = Invoke-HoiBackupGit $rootPath @('rev-parse', 'HEAD')
    $dirty = Invoke-HoiBackupGit $rootPath @('status', '--porcelain=v1', '--untracked-files=all')
    if ($after -ne $target -or $dirty) { throw '최신 운영 소스와 일치하지 않아 백업을 중단합니다.' }
    Write-Host "[OK] $branch = origin/feature/prod ($after)"
    return $after
}

# Run from the current production commit and preserve any unfinished local snapshot.
function Invoke-HoiBackupInWorktree([string]$Root) {
    $rootPath = Get-HoiBackupRepoRoot $Root
    Invoke-HoiBackupGit $rootPath @('fetch', 'origin', 'refs/heads/feature/prod:refs/remotes/origin/feature/prod') | Out-Null
    $target = Invoke-HoiBackupGit $rootPath @('rev-parse', 'origin/feature/prod')
    $backupRoot = Join-Path ([IO.Path]::GetTempPath()) ('hoibot_07_worktree_' + [guid]::NewGuid().ToString('N'))
    Invoke-HoiBackupGit $rootPath @('worktree', 'add', '--detach', $backupRoot, $target) | Out-Null

    $previousIsolation = $env:HOI_BACKUP_ISOLATED
    $completed = $false
    try {
        $runner = Join-Path $backupRoot 'tools\backup_legacy_data.bat'
        if (-not (Test-Path -LiteralPath $runner -PathType Leaf)) { throw '운영 소스에서 백업 스크립트를 찾을 수 없습니다.' }
        $env:HOI_BACKUP_ISOLATED = '1'
        Write-Host "[OK] 백업 전용 폴더: $backupRoot ($target)"
        & $runner
        if ($LASTEXITCODE -ne 0) { throw '07번 백업이 중단됐습니다.' }
        $completed = $true
    } finally {
        $env:HOI_BACKUP_ISOLATED = $previousIsolation
        try {
            $remaining = Invoke-HoiBackupGit $backupRoot @('status', '--porcelain=v1', '--untracked-files=all')
            $head = Invoke-HoiBackupGit $backupRoot @('rev-parse', 'HEAD')
            if ($completed -or (-not $remaining -and $head -eq $target)) {
                Invoke-HoiBackupGit $rootPath @('worktree', 'remove', $backupRoot) | Out-Null
            } else {
                Write-Host "[INFO] 백업 데이터와 작업 폴더를 보존했습니다: $backupRoot"
            }
        } catch {
            Write-Host "[WARN] 백업 작업 폴더를 보존했습니다: $backupRoot"
        }
    }
}

if ($MyInvocation.InvocationName -ne '.') {
    [Console]::OutputEncoding = New-Object Text.UTF8Encoding($false)
    try {
        if ($RunBackup) { Invoke-HoiBackupInWorktree $RepoPath }
        else { Sync-HoiBackupSource $RepoPath | Out-Null }
        exit 0
    }
    catch { Write-Host ('[FAIL] ' + $_.Exception.Message); exit 1 }
}
