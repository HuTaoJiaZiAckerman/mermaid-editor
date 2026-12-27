@echo off
chcp 65001 >nul
title Mermaid Editor Server

echo ====================================
echo   Mermaid 流程图编辑器
echo ====================================
echo.

REM 检查 Node.js 是否安装
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [错误] 未检测到 Node.js，请先安装 Node.js
    echo 下载地址：https://nodejs.org/
    pause
    exit /b 1
)

REM 检查 node_modules 是否存在
if not exist "node_modules\" (
    echo 首次运行，正在安装依赖...
    echo.
    call npm install
    if %errorlevel% neq 0 (
        echo [错误] 依赖安装失败
        pause
        exit /b 1
    )
    echo.
)

echo 正在启动服务器...
echo 访问地址：http://localhost:3456
echo.
echo 按 Ctrl+C 停止服务器
echo ====================================
echo.

node server.js

pause
