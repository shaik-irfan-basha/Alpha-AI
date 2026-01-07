@echo off
TITLE ALPHA AI Launcher
COLOR 0A
CLS

REM Temporarily add Node.js to PATH for this session
SET "PATH=%PATH%;C:\Program Files\nodejs\"

ECHO ========================================================
ECHO   🦁 ALPHA AI - Futuristic Intelligence Platform
ECHO ========================================================
ECHO.
ECHO [1/3] Checking for existing installation...
IF NOT EXIST "node_modules" (
    ECHO Dependencies missing. Installing...
    CALL npm install --no-audit
) ELSE (
    ECHO Dependencies found. Skipping install...
)

ECHO.
ECHO [3/3] Launching Development Server...
ECHO.
ECHO Open the link below in your browser (usually http://localhost:5173)
ECHO.

CALL npm run dev

PAUSE
