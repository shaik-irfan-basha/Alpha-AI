@echo off
TITLE ALPHA AI Builder
COLOR 0B
CLS

REM Temporarily add Node.js to PATH for this session
SET "PATH=%PATH%;C:\Program Files\nodejs\"

ECHO ========================================================
ECHO   🦁 ALPHA AI - Production Build Tool
ECHO ========================================================
ECHO.
ECHO [1/2] Installing dependencies (just in case)...
CALL npm install --no-audit

ECHO.
ECHO [2/2] Building for Production...
CALL npm run build

IF %ERRORLEVEL% EQU 0 (
    ECHO.
    ECHO ========================================================
    ECHO   ✅ BUILD SUCCESSFUL!
    ECHO   Your production files are in the 'dist' folder.
    ECHO ========================================================
) ELSE (
    ECHO.
    ECHO   ❌ BUILD FAILED. Please check the errors above.
)

PAUSE
