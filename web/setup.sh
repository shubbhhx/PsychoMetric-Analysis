#!/bin/bash
# Psychometric Website Setup Script for macOS/Linux

echo "======================================"
echo "Psychometric Analysis Website Setup"
echo "======================================"
echo ""

# Check Python
echo "Checking Python..."
if ! command -v python3 &> /dev/null; then
    echo "ERROR: Python3 is not installed"
    echo "Please install Python from https://www.python.org/downloads/"
    exit 1
fi

# Check Node.js
echo "Checking Node.js..."
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo ""
echo "Python and Node.js found!"
echo ""

# Setup Backend
echo "======================================"
echo "Setting up Backend..."
echo "======================================"
cd backend

if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv venv
fi

echo "Activating virtual environment..."
source venv/bin/activate

echo "Installing Python dependencies..."
pip install -r requirements.txt

cd ..

# Setup Frontend
echo ""
echo "======================================"
echo "Setting up Frontend..."
echo "======================================"
cd frontend

echo "Installing Node dependencies..."
npm install

cd ..

echo ""
echo "======================================"
echo "Setup Complete!"
echo "======================================"
echo ""
echo "Next steps:"
echo "1. Run the backend:"
echo "   cd backend"
echo "   source venv/bin/activate"
echo "   python run.py"
echo ""
echo "2. In a new terminal, run the frontend:"
echo "   cd frontend"
echo "   npm start"
echo ""
echo "The website will be available at: http://localhost:3000"
echo ""
