@echo off
rem Stops Song Nhac's background server (the one songnhac.vbs starts on port 8888).
for /f "tokens=5" %%p in ('netstat -ano ^| findstr /r /c:"127.0.0.1:8888 .*LISTENING"') do taskkill /PID %%p /F >nul 2>&1
echo Song Nhac server stopped.
timeout /t 2 >nul
