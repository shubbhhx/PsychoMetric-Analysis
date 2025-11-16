# Quick Start Guide

## Prerequisites
- Python 3.8+
- Node.js 14+
- npm

## Setup & Run (Windows PowerShell)

### 1. Setup Backend
```powershell
cd web/backend
python -m venv .venv
.\\.venv\\Scripts\\Activate.ps1
pip install -r requirements.txt
python run.py
```
Backend starts on http://localhost:5000

### 2. Setup Frontend (in new PowerShell window)
```powershell
cd web/frontend
npm install
npm start
```
Frontend opens at http://localhost:3000

## First Time Setup

1. Ensure `analyze_psychometric.py` has been run to generate output files
2. Verify `outputs/` folder exists with CSV files
3. Start both backend and frontend servers
4. Open http://localhost:3000 in your browser

## Features

🎯 **Dashboard** - Class overview and key metrics
👥 **Students** - Browse and search all students
📊 **Insights** - Cluster analysis and risk groups
📈 **Metrics** - ML model performance
👤 **Profiles** - Individual student analysis with recommendations

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Backend fails to start | Ensure Python and pip installed correctly |
| Frontend won't load | Install Node.js from https://nodejs.org |
| Data not showing | Run `python analyze_psychometric.py` first |
| CORS errors | Restart both servers |
| Port 3000/5000 in use | Change ports in code |

## File Structure
```
web/
├── backend/           # Flask API
├── frontend/          # React app
└── README.md         # This file
```

Enjoy your psychometric analysis dashboard! 🚀
