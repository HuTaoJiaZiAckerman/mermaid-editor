@echo off
title Mermaid Editor Server

echo ====================================
echo   Mermaid Diagram Editor
echo ====================================
echo.

REM Check Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js not found. Please install Node.js first.
    echo Download: https://nodejs.org/
    pause
    exit /b 1
)

REM Check node_modules
if not exist "node_modules\" (
    echo First run, installing dependencies...
    echo.
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install dependencies.
        pause
        exit /b 1
    )
    echo.
)

echo Starting server...
echo Open: http://localhost:3456
echo.
echo Press Ctrl+C to stop.
echo ====================================
echo.

node server.js

pause
