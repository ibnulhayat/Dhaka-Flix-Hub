@echo off
title Update DhakaFlix Catalog & Episodes
echo [1/2] Scanning DhakaFlix movies & TV series...
python "%~dp0update-catalog.py"
echo.
echo [2/2] Indexing individual TV / K-Drama / Anime episodes...
python "%~dp0index-episodes.py"
echo.
echo Done! If you host on GitHub Pages, commit and push the updated data\ folder.
pause
