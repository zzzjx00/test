@echo off
echo 正在启动心理健康小程序后端服务...
echo.

REM 检查Java是否安装
java -version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo 错误: 未检测到Java环境，请安装Java 8或更高版本。
    exit /b 1
)

REM 检查Maven是否安装
mvn -v >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo 错误: 未检测到Maven环境，请安装Maven。
    exit /b 1
)

echo 使用Maven构建并启动应用...
echo.

cd %~dp0
mvn spring-boot:run

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo 启动失败，请检查错误信息。
    pause
    exit /b 1
)

echo.
echo 应用已成功启动！