@echo off
echo 正在启动AI聊天后端服务...
echo.

REM 检查是否安装了Node.js
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
  echo 错误: 未找到Node.js，请先安装Node.js
  echo 您可以从 https://nodejs.org/ 下载并安装
  pause
  exit /b 1
)

REM 检查是否安装了依赖
if not exist node_modules (
  echo 正在安装依赖...
  call npm install
  if %ERRORLEVEL% neq 0 (
    echo 错误: 安装依赖失败
    pause
    exit /b 1
  )
)

REM 启动服务器
echo 启动服务器...
echo 按Ctrl+C可以停止服务器
echo.
call npm run dev

pause