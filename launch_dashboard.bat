@echo off
title Hot Dog AI Race Dashboard
cd /d "%~dp0"
echo Starting Hot Dog AI Race Dashboard on http://127.0.0.1:8787 ...
start "" /B python "%~dp0server.py" 8787
timeout /t 1 /nobreak >nul
start "" "http://127.0.0.1:8787"
