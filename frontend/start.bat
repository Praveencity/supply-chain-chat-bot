@echo off
REM Start Frontend Service - Windows
REM Run this in a terminal to start just the frontend

cd frontend

REM Install dependencies if node_modules doesn't exist
if not exist node_modules (
    echo Installing dependencies...
    call npm install
)

echo.
echo ============================================================
echo   Frontend Service Starting (React)
echo ============================================================
echo.
echo Application will be available at: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo ============================================================
echo.

REM Start the dev server
call npm run dev

pause
