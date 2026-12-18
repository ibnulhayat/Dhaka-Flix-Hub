@echo off
title Update DhakaFlix Catalog
echo Scanning DhakaFlix servers (172.16.50.7 & 172.16.50.14)...
echo.
python "%~dp0update-catalog.py"
echo.
echo Done! If you host on GitHub Pages, commit and push the updated data\ folder.
pause
