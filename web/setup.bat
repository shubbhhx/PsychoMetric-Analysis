@echo off
REM Psychometric Website Setup Script

echo ====================================
echo Psychometric Analysis Website Setup
echo ====================================
echo.

REM Check Python
echo Checking Python...
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python from https://www.python.org/downloads/
    pause
    exit /b 1
)

REM Check Node.js
echo Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo.
echo Python and Node.js found!
echo.

REM Setup Backend
echo ====================================
echo Setting up Backend...
echo ====================================
cd backend

if not exist .venv (
    echo Creating Python virtual environment...
    python -m venv .venv
)

echo Activating virtual environment...
call .venv\Scripts\activate.bat

echo Installing Python dependencies...
pip install -r requirements.txt

cd ..

REM Setup Frontend
echo.
echo ====================================
echo Setting up Frontend...
echo ====================================
cd frontend

echo Installing Node dependencies...
npm install

cd ..

echo.
echo ====================================
echo Setup Complete!
echo ====================================
echo.
echo Next steps:
echo 1. Run the backend:
echo    cd backend
echo    .venv\Scripts\activate.bat
echo    python run.py
echo.
echo 2. In a new terminal, run the frontend:
echo    cd frontend
echo    npm start
echo.
echo The website will be available at: http://localhost:3000
echo.
pause
