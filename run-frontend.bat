@echo off
echo Running frontend from: %~dp0frontend
cd /d "%~dp0frontend"
if not exist "node_modules\vite" (
  echo Installing dependencies...
  call npm install
)
npm run dev
