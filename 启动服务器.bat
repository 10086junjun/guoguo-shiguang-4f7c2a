@echo off
chcp 65001 >nul
cd /d "%~dp0"
title 果果食光 · 本地服务器

set "BUNDLED=D:\dsh数据目录\dsh-runtimes\dsh-next-primary-runtime\dependencies\python\python.exe"

if exist "%BUNDLED%" (
  "%BUNDLED%" serve.py
  goto :end
)

where py >nul 2>nul
if %errorlevel%==0 (
  py -3 serve.py
  goto :end
)

where python >nul 2>nul
if %errorlevel%==0 (
  python serve.py
  goto :end
)

echo 没有找到 Python。你还可以直接把整个文件夹发到手机上，用浏览器打开 index.html。
pause

:end
pause
