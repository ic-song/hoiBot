@echo off
chcp 65001 > nul
setlocal EnableExtensions EnableDelayedExpansion

set BRANCH_NAME=feature/hoi
set BASE_BRANCH=feature/prod

title hoiBot workflow 02 - 수정내용 올리기

echo.
echo ============================================================
echo  hoiBot Workflow 02 - 수정내용 올리기
echo ============================================================
echo.
echo  작업 브랜치 : %BRANCH_NAME%
echo  운영 브랜치 : %BASE_BRANCH%
echo.
echo  Rhino 검사 후 수정한 내용을 커밋하고 push합니다.
echo  %BASE_BRANCH% 병합 후 변경된 스크립트를 확인하고 push합니다.
echo ============================================================
echo.

echo [STEP 1/7] 프로젝트 폴더 이동
echo ------------------------------------------------------------
cd /d "%~dp0.."
if errorlevel 1 goto FAIL_PATH

echo [OK] PROJECT_DIR
cd

echo.
echo [SETUP] Git 작성자 정보 설정
echo ------------------------------------------------------------
git config user.name "jinminy2"
git config user.email "jinminy2@gmail.com"
if errorlevel 1 goto FAIL_GIT_CONFIG

echo [OK] git author ready

echo.
echo [STEP 2/7] 현재 브랜치 확인
echo ------------------------------------------------------------
for /f "tokens=*" %%i in ('git branch --show-current') do set CURRENT_BRANCH=%%i

if not "%CURRENT_BRANCH%"=="%BRANCH_NAME%" (
  git switch %BRANCH_NAME%
  if errorlevel 1 goto FAIL_BRANCH_SWITCH
)

git fetch origin
if errorlevel 1 goto FAIL_FETCH
echo.

git merge --ff-only origin/%BASE_BRANCH%
if errorlevel 1 goto FAIL_BASE_SYNC
echo.

git merge-base --is-ancestor origin/%BASE_BRANCH% HEAD
if errorlevel 1 goto FAIL_BASE_ANCESTOR
echo [OK] %BRANCH_NAME% is based on origin/%BASE_BRANCH%
echo.

for /f "tokens=*" %%i in ('git branch --show-current') do set CURRENT_BRANCH=%%i

if not "%CURRENT_BRANCH%"=="%BRANCH_NAME%" goto FAIL_BRANCH

echo [OK] 현재 브랜치: %CURRENT_BRANCH%

echo.
echo [STEP 3/7] 변경 파일 확인
echo ------------------------------------------------------------
git status --porcelain -- . > "%TEMP%\hoi_git_status.txt"

for %%A in ("%TEMP%\hoi_git_status.txt") do set STATUS_SIZE=%%~zA

if "%STATUS_SIZE%"=="0" goto FAIL_NO_CHANGE

echo.
echo 변경된 파일 목록:
git status --short

echo.
echo 수정내용 제목을 입력한 뒤 Enter를 누르세요.
echo 그냥 Enter를 누르면 기본값을 사용합니다.
set /p "WORK_MSG=> "

if "%WORK_MSG%"=="" set WORK_MSG=BM 코드 수정 반영

set COMMIT_MSG=%WORK_MSG%

echo.
echo [STEP 4/7] 변경내용 담기
echo ------------------------------------------------------------
echo [CHECK] Rhino JavaScript compatibility
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0check_rhino_compat.ps1"
if errorlevel 1 goto FAIL_RHINO

git add --all -- .
if errorlevel 1 goto FAIL_ADD

echo [OK] 변경내용 담기 완료

echo.
echo [STEP 5/7] 수정내용 기록
echo ------------------------------------------------------------
git commit -m "%COMMIT_MSG%"
if errorlevel 1 goto FAIL_COMMIT

echo [OK] 수정내용 기록 완료

echo.
echo [STEP 6/7] 원격 저장소 올리기
echo ------------------------------------------------------------
git push -u origin %BRANCH_NAME% --force-with-lease
if errorlevel 1 goto FAIL_PUSH

echo [OK] 원격 저장소 올리기 완료

echo.
echo [STEP 7/7] %BASE_BRANCH% 직접 병합 및 push
echo ------------------------------------------------------------
git switch %BASE_BRANCH%
if errorlevel 1 goto FAIL_PROD_SWITCH
echo.

git pull origin %BASE_BRANCH%
if errorlevel 1 goto FAIL_PROD_PULL
echo.

git merge %BRANCH_NAME%
if errorlevel 1 goto FAIL_PROD_MERGE
echo.

rem Check the merged candidate again if the remote branch changed the scripts.
git diff --quiet %BRANCH_NAME% HEAD -- main.js Info.js notice.js tools/check_rhino_compat.js tools/check_rhino_compat.ps1
if not errorlevel 1 goto RHINO_VERIFIED
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0check_rhino_compat.ps1"
if errorlevel 1 goto FAIL_RHINO
:RHINO_VERIFIED
git push origin %BASE_BRANCH%
if errorlevel 1 goto FAIL_PROD_PUSH

echo.
echo ============================================================
echo  SUCCESS - 수정내용 올리기 + %BASE_BRANCH% 반영 완료
echo ============================================================
echo.
echo  작업 브랜치 : %BRANCH_NAME%
echo  커밋 제목   : %COMMIT_MSG%
echo  운영 반영   : %BASE_BRANCH% push complete
echo ============================================================
pause
exit /b 0

:FAIL_PATH
echo.
echo ========================================
echo [FAIL] 프로젝트 폴더 이동 실패
echo BAT 파일 위치를 확인하세요.
echo 예상 위치: HOIBOT/tools/
echo ========================================
pause
exit /b 1

:FAIL_RHINO
echo [FAIL] Rhino check failed. See the error above. Production push stopped.
pause
exit /b 1

:FAIL_GIT_CONFIG
echo.
echo ========================================
echo [FAIL] Git 작성자 정보 설정 실패
echo user.name / user.email 설정 중 문제가 발생했습니다.
echo ========================================
pause
exit /b 1

:FAIL_BRANCH
echo.
echo ========================================
echo [FAIL] 현재 작업 위치가 올바르지 않습니다.
echo 현재 브랜치: %CURRENT_BRANCH%
echo 필요한 브랜치: %BRANCH_NAME%
echo.
echo 먼저 01_새작업시작.bat 를 실행하세요.
echo ========================================
pause
exit /b 1

:FAIL_BRANCH_SWITCH
echo.
echo ========================================
echo [FAIL] feature/hoi branch switch failed.
echo Run 01 first, or check branch state.
echo ========================================
pause
exit /b 1

:FAIL_FETCH
echo.
echo ========================================
echo [FAIL] git fetch origin failed.
echo Check network or GitHub permission.
echo ========================================
pause
exit /b 1

:FAIL_BASE_SYNC
echo.
echo ========================================
echo [FAIL] feature/hoi could not fast-forward from origin/feature/prod.
echo Resolve branch divergence or conflicts first.
echo ========================================
pause
exit /b 1

:FAIL_BASE_ANCESTOR
echo.
echo ========================================
echo [FAIL] feature/hoi is not based on origin/feature/prod.
echo Run 01 first, or check branch history before uploading.
echo ========================================
pause
exit /b 1

:FAIL_NO_CHANGE
echo.
echo ========================================
echo [FAIL] 수정된 내용이 없습니다.
echo 커밋할 변경사항이 있는지 확인하세요.
echo ========================================
pause
exit /b 1

:FAIL_ADD
echo.
echo ========================================
echo [FAIL] 변경내용 담기 실패
echo git add 처리 중 문제가 발생했습니다.
echo ========================================
pause
exit /b 1

:FAIL_COMMIT
echo.
echo ========================================
echo [FAIL] 수정내용 기록 실패
echo 커밋 처리 중 문제가 발생했습니다.
echo ========================================
pause
exit /b 1

:FAIL_PUSH
echo.
echo ========================================
echo [FAIL] 원격 저장소 올리기 실패
echo GitHub 권한 또는 인터넷 연결을 확인하세요.
echo ========================================
pause
exit /b 1

:FAIL_PROD_SWITCH
echo.
echo ========================================
echo [FAIL] feature/prod branch switch failed.
echo Check feature/prod branch state.
echo ========================================
pause
exit /b 1

:FAIL_PROD_PULL
echo.
echo ========================================
echo [FAIL] feature/prod pull failed.
echo Check conflicts, network, or GitHub permission.
echo ========================================
pause
exit /b 1

:FAIL_PROD_MERGE
echo.
echo ========================================
echo [FAIL] feature/hoi merge into feature/prod failed.
echo Resolve merge conflicts before pushing prod.
echo ========================================
pause
exit /b 1

:FAIL_PROD_PUSH
echo.
echo ========================================
echo [FAIL] feature/prod push failed.
echo Check GitHub permission or remote branch state.
echo ========================================
pause
exit /b 1
