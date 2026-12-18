@echo off
title DhakaFlix Hub Local Server
echo Starting DhakaFlix Hub at http://localhost:8000 ...
echo Keep this window open while browsing. Press Ctrl+C to stop.
echo.
start "" "http://localhost:8000"
python -m http.server 8000
pause
