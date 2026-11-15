@echo off
cd /d "%~dp0\.."
echo ====================================================
echo  Daily Developer Pulse - Automated Sync
echo ====================================================
echo.
echo [1/3] Fetching latest trending React, TypeScript & AI repos...
node scripts/fetch-trends.js
if %errorlevel% neq 0 (
    echo Error fetching trends!
    pause
    exit /b %errorlevel%
)
echo.
echo [2/3] Staging changes...
git add DAILY_DIGEST.md data/pulse-history.json
echo.
echo [3/3] Committing and pushing to GitHub...
git commit -m "chore(cron): automated daily tech pulse sync [%date%]"
git push origin main
echo.
echo ====================================================
echo  SUCCESS! Your daily green contribution is LIVE!
echo ====================================================
timeout /t 5
