@echo off
setlocal
cd /d "%~dp0"
set "NEXT_TELEMETRY_DISABLED=1"
set "NODE=node.exe"
where node.exe >nul 2>&1
if errorlevel 1 set "NODE=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"

"%NODE%" --version >nul 2>&1
if errorlevel 1 (
  echo Installez Node.js 20.9 ou plus recent pour lancer le site.
  pause
  exit /b 1
)

if not exist "node_modules\next\dist\bin\next" (
  echo Les dependances sont manquantes. Installez-les selon le fichier README.md.
  pause
  exit /b 1
)

curl.exe --silent --fail --max-time 2 http://127.0.0.1:3100/ -o NUL
if not errorlevel 1 (
  start "" "http://localhost:3100"
  exit /b 0
)

echo Ouverture de Patisserie Yassmine sur http://localhost:3100
start "" /b powershell.exe -NoProfile -Command "for ($i=0; $i -lt 30; $i++) { try { Invoke-WebRequest -UseBasicParsing -Uri 'http://127.0.0.1:3100/' -TimeoutSec 3 | Out-Null; Start-Process 'http://localhost:3100'; break } catch { Start-Sleep -Seconds 1 } }"
"%NODE%" "node_modules\next\dist\bin\next" dev --hostname 127.0.0.1 --port 3100
if errorlevel 1 pause
