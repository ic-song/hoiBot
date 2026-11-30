@echo off
chcp 65001 > nul
setlocal EnableExtensions
echo [0/7] 최신 운영 소스로 백업 전용 작업 폴더 준비
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0sync_legacy_backup_source.ps1" -RepoPath "%~dp0.." -RunBackup
set "HOI_BACKUP_EXIT=%ERRORLEVEL%"
pause
exit /b %HOI_BACKUP_EXIT%
