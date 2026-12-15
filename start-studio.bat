@echo off
setlocal
cd /d "%~dp0"
title Roblox 3D Hoodie Studio - http://localhost:8765

echo ==============================================================
echo   Roblox 3D Hoodie Studio
echo   Starting Local Server on http://localhost:8765
echo ==============================================================
echo.

REM Check if port 8765 is already listening
netstat -ano | findstr /R /C:":8765 .*LISTENING" >nul 2>&1
if %errorlevel%==0 (
  echo [INFO] Local server is already running on http://localhost:8765
  echo [INFO] Opening Roblox 3D Hoodie Studio in your browser...
  start "" "http://localhost:8765"
  timeout /t 2 /nobreak >nul
  exit /b 0
)

REM Prefer Python (standard library http.server, instant zero-install startup)
python --version >nul 2>&1
if %errorlevel%==0 (
  echo [OK] Detected Python. Launching local server...
  echo [INFO] URL: http://localhost:8765
  echo [INFO] Press Ctrl+C or close this window to stop the server.
  echo.
  start "" /min cmd /c "timeout /t 1 /nobreak >nul & start http://localhost:8765"
  python -m http.server 8765
  goto :ended
)

REM Fallback to Windows Python Launcher (py -3)
py -3 --version >nul 2>&1
if %errorlevel%==0 (
  echo [OK] Detected Python Launcher ^(py -3^). Launching local server...
  echo [INFO] URL: http://localhost:8765
  echo [INFO] Press Ctrl+C or close this window to stop the server.
  echo.
  start "" /min cmd /c "timeout /t 1 /nobreak >nul & start http://localhost:8765"
  py -3 -m http.server 8765
  goto :ended
)

REM Fallback to Node.js npx serve
where npx >nul 2>&1
if %errorlevel%==0 (
  echo [OK] Detected Node.js ^(npx^). Launching local server...
  echo [INFO] URL: http://localhost:8765
  echo [INFO] Press Ctrl+C or close this window to stop the server.
  echo.
  start "" /min cmd /c "timeout /t 1 /nobreak >nul & start http://localhost:8765"
  call npx -y serve -l 8765 .
  goto :ended
)

echo [ERROR] Neither Python nor Node.js ^(npx^) was found on this PC.
echo.
echo Please install one of the following to run the local studio server:
echo   - Python 3: https://www.python.org/downloads/
echo   - Node.js : https://nodejs.org/
echo.
echo Or open the hosted web studio directly at:
echo   https://0855241347oun-ctrl.github.io/Roblox-model/
echo.
pause
exit /b 1

:ended
echo.
echo [INFO] Local server stopped.
endlocal
exit /b 0
