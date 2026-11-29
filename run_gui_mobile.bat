@echo off
setlocal
if not defined CTDT_MONITOR_HOST (
    set /p "CTDT_MONITOR_HOST=Enter the PC's LAN IPv4 address: "
)
if not defined CTDT_MONITOR_HOST exit /b 1
call "%~dp0run_gui.bat" --mobile-monitor %*
