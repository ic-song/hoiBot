@echo off
chcp 65001 > nul
setlocal EnableExtensions EnableDelayedExpansion

if not defined ADB_EXE set "ADB_EXE=C:\LDPlayer\LDPlayer9\adb.exe"
if not defined LD_CONSOLE_EXE set "LD_CONSOLE_EXE=C:\LDPlayer\LDPlayer9\ldconsole.exe"
if not defined TARGET_LD_INDEX set "TARGET_LD_INDEX=auto"
set "BACKUP_BOT_FILE=/storage/emulated/0/hoiland/hoiland/Bots/main/main.js"
if not defined TARGET_ADB_DEVICE set "TARGET_ADB_DEVICE=auto"
set "REMOTE_DATA_DIR=/storage/emulated/0/호이랜드"
set "PROD_BRANCH=feature/prod"
set "WORK_BRANCH=feature/hoi"
for %%I in ("%~dp0..") do set "TARGET_REPO=%%~fI"
set "LOCAL_DATA_DIR=%TARGET_REPO%\data"
set "DID_PUSHD=0"
set "DATA_REPLACED=0"

title hoiBot LDPlayer data pull and prod push

echo.
echo ============================================================
echo  hoiBot LDPlayer 운영 데이터 전체 내려받기 + PROD 반영
echo ============================================================
echo  %REMOTE_DATA_DIR% 전체를 ADB pull하여
echo  !LOCAL_DATA_DIR! 로 교체한 뒤
echo  운영 브랜치를 기준으로 새 데이터 작업 브랜치를 만든 뒤 PROD에 반영합니다.
echo  DB import와 main 브랜치 동기화는 수행하지 않습니다.
echo ============================================================
echo.

if not exist "%ADB_EXE%" goto FAIL_ADB_EXE
if not exist "%LOCAL_DATA_DIR%\" goto FAIL_LOCAL_DATA
pushd "%TARGET_REPO%"
if errorlevel 1 goto FAIL_REPO_PATH
set "DID_PUSHD=1"

for /f %%t in ('powershell -NoProfile -Command "Get-Date -Format yyyyMMdd_HHmmss"') do set "RUN_TS=%%t"
set "SOURCE_BRANCH=feature/hoi-data-snapshot-%RUN_TS%-%RANDOM%"
set "PULL_ROOT=%TEMP%\hoibot_adb_pull_%RUN_TS%_%RANDOM%"
set "PULLED_DATA_DIR=%PULL_ROOT%\data"
set "CONNECTION_RESULT_FILE=%PULL_ROOT%\connection.env"
set "INCOMING_DIR=%TARGET_REPO%\.hoibot_data_incoming_%RUN_TS%_%RANDOM%"
set "ROLLBACK_DIR=%TARGET_REPO%\.hoibot_data_rollback_%RUN_TS%_%RANDOM%"
set "FAILED_PULL_DIR=%TARGET_REPO%\.hoibot_data_failed_%RUN_TS%_%RANDOM%"
set "GIT_STATUS_FILE=%TEMP%\hoibot_git_status_%RUN_TS%_%RANDOM%.txt"

echo [1/7] Git 사전 안전 확인
echo ------------------------------------------------------------
set "CURRENT_BRANCH="
for /f "delims=" %%b in ('git branch --show-current') do set "CURRENT_BRANCH=%%b"
if "!HOI_BACKUP_ISOLATED!"=="1" (
    if defined CURRENT_BRANCH goto FAIL_SOURCE_BRANCH
) else (
    if not "!CURRENT_BRANCH!"=="%PROD_BRANCH%" if not "!CURRENT_BRANCH!"=="%WORK_BRANCH%" goto FAIL_SOURCE_BRANCH
)

git status --porcelain=v1 --untracked-files=all > "%GIT_STATUS_FILE%"
if errorlevel 1 goto FAIL_GIT_STATUS
for %%A in ("%GIT_STATUS_FILE%") do if not "%%~zA"=="0" goto FAIL_GIT_DIRTY

git fetch origin %PROD_BRANCH%
if errorlevel 1 goto FAIL_GIT_FETCH
for /f %%h in ('git rev-parse HEAD') do set "START_HEAD=%%h"
for /f %%h in ('git rev-parse origin/%PROD_BRANCH%') do set "REMOTE_PROD_HEAD=%%h"
if /i not "!START_HEAD!"=="!REMOTE_PROD_HEAD!" goto FAIL_GIT_BASE
echo [OK] clean !CURRENT_BRANCH! = origin/%PROD_BRANCH%
echo.

if exist "%PULL_ROOT%\" goto FAIL_PATH_COLLISION
if exist "%INCOMING_DIR%\" goto FAIL_PATH_COLLISION
if exist "%ROLLBACK_DIR%\" goto FAIL_PATH_COLLISION
if exist "%FAILED_PULL_DIR%\" goto FAIL_PATH_COLLISION
mkdir "%PULL_ROOT%" > nul 2>&1
if errorlevel 1 goto FAIL_PULL_ROOT

echo [2/7] 메인봇 백업 대상 확인
echo ------------------------------------------------------------
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0connect_legacy_adb.ps1" -AdbExe "%ADB_EXE%" -LdConsoleExe "%LD_CONSOLE_EXE%" -TargetFile "%BACKUP_BOT_FILE%" -TargetLdIndex "%TARGET_LD_INDEX%" -TargetDevice "%TARGET_ADB_DEVICE%" -ResultFile "%CONNECTION_RESULT_FILE%"
if errorlevel 1 goto FAIL_TARGET_DEVICE
if not exist "%CONNECTION_RESULT_FILE%" goto FAIL_TARGET_DEVICE
set "VERIFIED_BACKUP_DEVICE="
for /f "usebackq tokens=1,* delims==" %%a in ("%CONNECTION_RESULT_FILE%") do (
    if "%%a"=="TARGET_ADB_DEVICE" set "VERIFIED_BACKUP_DEVICE=%%b"
)
if not defined VERIFIED_BACKUP_DEVICE goto FAIL_TARGET_DEVICE
set "TARGET_ADB_DEVICE=!VERIFIED_BACKUP_DEVICE!"
echo [OK] 메인봇 백업 대상 = !TARGET_ADB_DEVICE!
echo.

echo [3/7] LDPlayer /호이랜드 확인
echo ------------------------------------------------------------
"%ADB_EXE%" -s "!TARGET_ADB_DEVICE!" shell "ls -ld '%REMOTE_DATA_DIR%'"
if errorlevel 1 goto FAIL_REMOTE_DATA
echo [OK] %REMOTE_DATA_DIR%
echo.

echo [4/7] /호이랜드 정식 파일을 TEMP로 내려받기 ^(임시 파일, 쿠폰 원본, 개발자노트 제외^)
echo ------------------------------------------------------------
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0pull_legacy_data.ps1" -AdbExe "%ADB_EXE%" -Device "!TARGET_ADB_DEVICE!" -RemoteDir "%REMOTE_DATA_DIR%" -Destination "%PULLED_DATA_DIR%"
if errorlevel 1 goto FAIL_PULL
if not exist "%PULLED_DATA_DIR%\" goto FAIL_PULL

for /f %%c in ('powershell -NoProfile -Command "$files=@(Get-ChildItem -LiteralPath $env:PULLED_DATA_DIR -File -Recurse); Write-Output $files.Count"') do set "PULL_COUNT=%%c"
if not defined PULL_COUNT goto FAIL_PULL
if "!PULL_COUNT!"=="0" goto FAIL_PULL
echo [OK] /호이랜드 전체 !PULL_COUNT!개 TEMP 내려받기 완료
echo.

echo [5/7] 내려받은 전체 데이터로 저장소 data 교체
echo ------------------------------------------------------------
git switch -c %SOURCE_BRANCH% !START_HEAD!
if errorlevel 1 goto FAIL_SOURCE_SWITCH
robocopy "%PULLED_DATA_DIR%" "%INCOMING_DIR%" /E /COPY:DAT /R:1 /W:1 > "%PULL_ROOT%\incoming_copy.log" 2>&1
set "ROBOCOPY_CODE=!ERRORLEVEL!"
if !ROBOCOPY_CODE! GEQ 8 goto FAIL_COPY
copy /b /y "%LOCAL_DATA_DIR%\hoiBotChangeLog.json" "%INCOMING_DIR%\hoiBotChangeLog.json" > nul
if errorlevel 1 goto FAIL_COPY

move "%LOCAL_DATA_DIR%" "%ROLLBACK_DIR%" > nul 2>&1
if errorlevel 1 goto FAIL_ROLLBACK
move "%INCOMING_DIR%" "%LOCAL_DATA_DIR%" > nul 2>&1
if errorlevel 1 goto FAIL_PULL_RESTORE
set "DATA_REPLACED=1"

powershell -NoProfile -ExecutionPolicy Bypass -Command "$p=[IO.Path]::GetFullPath($env:ROLLBACK_DIR); $base=[IO.Path]::GetFullPath($env:TARGET_REPO + '\.hoibot_data_rollback_'); if(-not $p.StartsWith($base,[StringComparison]::OrdinalIgnoreCase)){exit 81}; Remove-Item -LiteralPath $p -Recurse -Force"
if errorlevel 1 echo [WARN] 이전 data 롤백 폴더 정리 실패: !ROLLBACK_DIR!
powershell -NoProfile -ExecutionPolicy Bypass -Command "$p=[IO.Path]::GetFullPath($env:PULL_ROOT); $base=[IO.Path]::GetFullPath($env:TEMP + '\hoibot_adb_pull_'); if(-not $p.StartsWith($base,[StringComparison]::OrdinalIgnoreCase)){exit 82}; Remove-Item -LiteralPath $p -Recurse -Force"
if errorlevel 1 echo [WARN] TEMP 폴더 정리 실패: !PULL_ROOT!
echo [OK] 저장소 data 전체 교체 완료
echo.

echo [6/7] data-only 커밋 및 %SOURCE_BRANCH% push
echo ------------------------------------------------------------
powershell -NoProfile -ExecutionPolicy Bypass -Command "$lines=@(git -c core.quotepath=false status --porcelain=v1 --untracked-files=all); if($LASTEXITCODE -ne 0){exit 91}; if($lines.Count -eq 0){exit 92}; foreach($line in $lines){if($line.Length -lt 4){exit 93}; $p=$line.Substring(3).Trim([char]34); if($p.Contains(' -> ')){$p=$p.Substring($p.LastIndexOf(' -> ') + 4).Trim([char]34)}; if(-not ($p -eq 'data' -or $p.StartsWith('data/'))){exit 94}}"
set "DATA_STATUS_CODE=!ERRORLEVEL!"
if "!DATA_STATUS_CODE!"=="92" goto NO_DATA_CHANGES
if not "!DATA_STATUS_CODE!"=="0" goto FAIL_NON_DATA_CHANGE

git add -A -- data
if errorlevel 1 goto FAIL_GIT_ADD
git diff --cached --quiet -- data/hoiBotChangeLog.json
if errorlevel 1 goto FAIL_COMMIT_SCOPE
git diff --cached --quiet -- data
if not errorlevel 1 goto NO_DATA_CHANGES

git commit -m "운영 데이터 스냅샷 %RUN_TS%"
if errorlevel 1 goto FAIL_GIT_COMMIT
set "DATA_CHANGED=1"
for /f %%h in ('git rev-parse HEAD') do set "SNAPSHOT_COMMIT=%%h"

powershell -NoProfile -ExecutionPolicy Bypass -Command "$names=@(git -c core.quotepath=false diff-tree --no-commit-id --name-only -r HEAD); if($LASTEXITCODE -ne 0 -or $names.Count -eq 0){exit 95}; foreach($p in $names){if(-not ($p -eq 'data' -or $p.StartsWith('data/'))){exit 96}}"
if errorlevel 1 goto FAIL_COMMIT_SCOPE

git push origin %SOURCE_BRANCH%
if errorlevel 1 goto FAIL_SOURCE_PUSH
git fetch origin %SOURCE_BRANCH%
if errorlevel 1 goto FAIL_GIT_FETCH
for /f %%h in ('git rev-parse origin/%SOURCE_BRANCH%') do set "REMOTE_SOURCE_HEAD=%%h"
if /i not "!SNAPSHOT_COMMIT!"=="!REMOTE_SOURCE_HEAD!" goto FAIL_SOURCE_VERIFY
echo [OK] origin/%SOURCE_BRANCH% = !SNAPSHOT_COMMIT!
goto REFLECT_PROD

:NO_DATA_CHANGES
git reset > nul 2>&1
set "DATA_CHANGED=0"
set "SNAPSHOT_COMMIT=!START_HEAD!"
echo [INFO] data 변경 없음 - 기존 원격 commit을 검증합니다.

:REFLECT_PROD
echo.
echo [7/7] 동일 commit을 %PROD_BRANCH%에 반영 및 원격 검증
echo ------------------------------------------------------------
git fetch origin %PROD_BRANCH%
if errorlevel 1 goto FAIL_GIT_AFTER_DATA
if "!HOI_BACKUP_ISOLATED!"=="1" goto REFLECT_PROD_ISOLATED
git switch %PROD_BRANCH%
if errorlevel 1 goto FAIL_PROD_SWITCH
git merge --ff-only origin/%PROD_BRANCH%
if errorlevel 1 goto FAIL_PROD_SYNC
git merge --ff-only !SNAPSHOT_COMMIT!
if errorlevel 1 goto FAIL_PROD_REFLECT
git push origin %PROD_BRANCH%
if errorlevel 1 goto FAIL_PROD_PUSH
goto VERIFY_PROD

:REFLECT_PROD_ISOLATED
rem Keep the operator's production checkout unchanged and reject concurrent remote changes.
git merge-base --is-ancestor origin/%PROD_BRANCH% !SNAPSHOT_COMMIT!
if errorlevel 1 goto FAIL_PROD_REFLECT
git push origin !SNAPSHOT_COMMIT!:refs/heads/%PROD_BRANCH%
if errorlevel 1 goto FAIL_PROD_PUSH

:VERIFY_PROD
git fetch origin %PROD_BRANCH%
if errorlevel 1 goto FAIL_GIT_AFTER_DATA
for /f %%h in ('git rev-parse origin/%PROD_BRANCH%') do set "REMOTE_PROD_HEAD=%%h"
if /i not "!SNAPSHOT_COMMIT!"=="!REMOTE_PROD_HEAD!" goto FAIL_PROD_VERIFY
if "!DATA_CHANGED!"=="0" (
    if "!HOI_BACKUP_ISOLATED!"=="1" git switch --detach !SNAPSHOT_COMMIT! > nul 2>&1
    git branch -d %SOURCE_BRANCH% > nul 2>&1
)
echo [OK] origin/%PROD_BRANCH% = !SNAPSHOT_COMMIT!
goto SUCCESS

:FAIL_PULL_RESTORE
if exist "%LOCAL_DATA_DIR%\" move "%LOCAL_DATA_DIR%" "%FAILED_PULL_DIR%" > nul 2>&1
if exist "%ROLLBACK_DIR%\" move "%ROLLBACK_DIR%" "%LOCAL_DATA_DIR%" > nul 2>&1
if not exist "%LOCAL_DATA_DIR%\" goto FAIL_RESTORE_FATAL
echo [FAIL] ADB pull 또는 data 교체 실패 - 기존 data 자동 복원 완료
goto FAIL_END

:SUCCESS
if exist "%GIT_STATUS_FILE%" del /q "%GIT_STATUS_FILE%" > nul 2>&1
echo.
echo ============================================================
echo  SUCCESS - 운영 데이터 pull + PROD 반영 완료
echo ============================================================
echo  내려받은 파일: !PULL_COUNT!개
if not "!HOI_BACKUP_ISOLATED!"=="1" echo  대상 data: !LOCAL_DATA_DIR!
echo  source/prod commit: !SNAPSHOT_COMMIT!
echo ============================================================
goto SUCCESS_END

:FAIL_ADB_EXE
echo [FAIL] ADB 파일 없음: %ADB_EXE%
goto FAIL_END
:FAIL_LOCAL_DATA
echo [FAIL] 기존 data 폴더 없음: !LOCAL_DATA_DIR!
goto FAIL_END
:FAIL_REPO_PATH
echo [FAIL] 저장소 경로 이동 실패: !TARGET_REPO!
goto FAIL_END
:FAIL_SOURCE_BRANCH
echo [FAIL] 시작 브랜치는 %PROD_BRANCH% 또는 %WORK_BRANCH%여야 합니다. 현재: !CURRENT_BRANCH!
goto FAIL_END
:FAIL_GIT_STATUS
echo [FAIL] Git 상태 확인 실패
goto FAIL_END
:FAIL_GIT_DIRTY
echo [FAIL] 실행 전 working tree가 깨끗하지 않습니다. 변경 파일을 확인하세요.
goto FAIL_END
:FAIL_GIT_FETCH
echo [FAIL] 원격 Git 정보 갱신 실패
if "!DATA_REPLACED!"=="1" goto FAIL_GIT_AFTER_DATA
goto FAIL_END
:FAIL_GIT_BASE
echo [FAIL] 현재 !CURRENT_BRANCH!가 origin/%PROD_BRANCH%와 일치하지 않습니다. 먼저 최신화하세요.
goto FAIL_END
:FAIL_SOURCE_SWITCH
echo [FAIL] 데이터 작업 브랜치 생성 실패: %SOURCE_BRANCH%
goto FAIL_END
:FAIL_PATH_COLLISION
echo [FAIL] 임시 또는 롤백 경로가 이미 존재함
goto FAIL_END
:FAIL_PULL_ROOT
echo [FAIL] TEMP 폴더 생성 실패: !PULL_ROOT!
goto FAIL_END
:FAIL_TARGET_DEVICE
echo [FAIL] 메인봇 백업 대상 확인 실패 - 위 연결 진단을 확인하세요.
echo [INFO] 대상이 여러 개이면 TARGET_LD_INDEX 또는 TARGET_ADB_DEVICE를 지정하세요.
goto FAIL_END
:FAIL_REMOTE_DATA
echo [FAIL] LDPlayer 경로 확인 실패: %REMOTE_DATA_DIR%
goto FAIL_END
:FAIL_PULL
echo [FAIL] 정식 데이터 TEMP pull 또는 검증 실패 - 로컬 data 교체 전 중단
goto FAIL_END
:FAIL_COPY
echo [FAIL] 내려받은 데이터의 저장소 교체 후보 복사 실패
goto FAIL_END
:FAIL_ROLLBACK
echo [FAIL] 기존 data 롤백 보관 실패
goto FAIL_END
:FAIL_NON_DATA_CHANGE
echo [FAIL] data 외 변경이 감지되어 Git 반영을 중단합니다.
goto FAIL_GIT_AFTER_DATA
:FAIL_GIT_ADD
echo [FAIL] data stage 실패
goto FAIL_GIT_AFTER_DATA
:FAIL_GIT_COMMIT
echo [FAIL] data snapshot commit 실패
goto FAIL_GIT_AFTER_DATA
:FAIL_COMMIT_SCOPE
echo [FAIL] 생성된 commit에 data 외 파일이 포함되어 반영을 중단합니다.
goto FAIL_GIT_AFTER_DATA
:FAIL_SOURCE_PUSH
echo [FAIL] origin/%SOURCE_BRANCH% push 실패
goto FAIL_GIT_AFTER_DATA
:FAIL_SOURCE_VERIFY
echo [FAIL] origin/%SOURCE_BRANCH% commit SHA 검증 실패
goto FAIL_GIT_AFTER_DATA
:FAIL_PROD_SWITCH
echo [FAIL] %PROD_BRANCH% 전환 실패
goto FAIL_GIT_AFTER_DATA
:FAIL_PROD_SYNC
echo [FAIL] %PROD_BRANCH% 최신화 실패
goto FAIL_GIT_AFTER_DATA
:FAIL_PROD_REFLECT
echo [FAIL] 동일 source commit을 %PROD_BRANCH%에 fast-forward 반영할 수 없습니다.
goto FAIL_GIT_AFTER_DATA
:FAIL_PROD_PUSH
echo [FAIL] origin/%PROD_BRANCH% push 실패
goto FAIL_GIT_AFTER_DATA
:FAIL_PROD_VERIFY
echo [FAIL] origin/%PROD_BRANCH% commit SHA 검증 실패
goto FAIL_GIT_AFTER_DATA
:FAIL_RESTORE_FATAL
echo [CRITICAL] 기존 data 자동 복원 실패
echo [CRITICAL] 롤백 폴더: !ROLLBACK_DIR!
echo [CRITICAL] 실패한 pull 보존 폴더: !FAILED_PULL_DIR!
goto FAIL_END

:FAIL_GIT_AFTER_DATA
for /f "delims=" %%b in ('git branch --show-current') do set "CURRENT_BRANCH=%%b"
if "!CURRENT_BRANCH!"=="%PROD_BRANCH%" git switch %SOURCE_BRANCH% > nul 2>&1
echo [FAIL] data 로컬 교체는 완료됐지만 Git/PROD 반영은 완료되지 않았습니다.
goto FAIL_END

:FAIL_END
if exist "%GIT_STATUS_FILE%" del /q "%GIT_STATUS_FILE%" > nul 2>&1
echo 운영 원본과 DB는 변경하지 않았습니다.
if defined PULL_ROOT if exist "%PULL_ROOT%\" echo TEMP 진단 경로: !PULL_ROOT!
if defined INCOMING_DIR if exist "%INCOMING_DIR%\" echo 교체 후보 보존 경로: !INCOMING_DIR!
if "%DID_PUSHD%"=="1" popd > nul 2>&1
if not "!HOI_BACKUP_ISOLATED!"=="1" pause
exit /b 1

:SUCCESS_END
if "%DID_PUSHD%"=="1" popd > nul 2>&1
if not "!HOI_BACKUP_ISOLATED!"=="1" pause
exit /b 0
