# 🎓 Psychometric Analysis Website - Complete Setup Guide

## 📋 Overview

This is a **full-stack web application** built for visualizing and analyzing psychometric data from student surveys. The system provides interactive dashboards, student profiles, class insights, and ML model performance metrics.

## 🎯 Quick Start (Windows)

### Option 1: Automated Setup
```powershell
cd web
.\setup.bat
```

### Option 2: Manual Setup
Follow the steps in `web/QUICKSTART.md`

---

## 📁 Project Structure

```
psycho - website/
│
├── analyze_psychometric.py      # Main analysis script (generates data)
├── data.csv                     # Input survey data
├── requirements.txt             # Python dependencies (analysis)
│
├── outputs/                     # Generated analysis output
│   ├── class_insights.csv
│   ├── student_scores.csv
│   ├── model_metrics.csv
│   ├── high_confidence.csv
│   ├── low_confidence.csv
│   ├── high_stress.csv
│   ├── low_happiness.csv
│   └── plots/                   # Student profile images
│
└── web/                         # 🆕 Website application
    ├── backend/                 # Flask API
    │   ├── app/
    │   │   ├── __init__.py
    │   │   ├── data_loader.py   # Data loading logic
    │   │   └── routes/
    │   │       └── api.py       # API endpoints
    │   ├── run.py               # Start backend
    │   ├── requirements.txt
    │   └── .venv/               # Virtual environment
    │
    ├── frontend/                # React App
    │   ├── src/
    │   │   ├── components/      # Reusable React components
    │   │   ├── pages/           # Page components
    │   │   ├── App.js
    │   │   └── App.css
    │   ├── public/
    │   ├── package.json
    │   └── node_modules/        # Dependencies
    │
    ├── README.md                # Full documentation
    ├── QUICKSTART.md            # Quick start guide
    ├── setup.bat                # Windows setup
    ├── setup.sh                 # Mac/Linux setup
    ├── .gitignore
    └── .env.example             # Environment template
```

---

## ⚙️ Prerequisites

Before starting, ensure you have:

- **Python 3.8+** - Download from [python.org](https://www.python.org/downloads/)
- **Node.js 14+** - Download from [nodejs.org](https://nodejs.org/)
- **Git** (optional) - For version control

### Verify Installation
```powershell
python --version
node --version
npm --version
```

---

## 🚀 Installation Steps

### Step 1: Generate Analysis Data
First, run the main psychometric analysis script (if not already done):

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python analyze_psychometric.py
```

This creates the `outputs/` folder with all necessary CSV files and plots.

### Step 2: Setup Backend

```powershell
cd web\backend

# Create virtual environment
python -m venv .venv

# Activate it
.\.venv\Scripts\Activate.ps1

# Install dependencies
pip install -r requirements.txt

# Start the server
python run.py
```

✅ Backend runs on: **http://localhost:5000**

### Step 3: Setup Frontend (new PowerShell window)

```powershell
cd web\frontend

# Install dependencies
npm install

# Start development server
npm start
```

✅ Frontend opens at: **http://localhost:3000**

---

## 🌐 Using the Website

### 📊 Dashboard
- **Overview of entire class**
- Key metrics: average confidence, happiness, mental pressure
- Risk indicators: high stress, low confidence, low happiness counts
- Interactive charts showing trends

### 👥 Students Page
- **Browse all students**
- Search by name
- Filter by risk category:
  - All Students
  - High Stress
  - Low Confidence
  - Low Happiness
- Click "View" to see individual profiles

### 👤 Student Profiles
- **Detailed individual analysis**
- Score breakdown with percentiles:
  - Confidence (1-5 scale)
  - Happiness (1-5 scale)
  - Mental Pressure (1-5 scale)
- Personalized recommendations based on patterns
- Student profile chart (bar graph)
- Cluster membership information
- PCA coordinates

### 📈 Class Insights
- **Cluster Analysis**: View psychometric clusters
  - Cluster membership size
  - Average metrics per cluster
  - Members list
- **High Confidence Students**: Confidence ≥ 4.0
- **Low Confidence Students**: Confidence ≤ 2.5
- **High Stress Students**: Mental Pressure ≥ 4.0
- **Low Happiness Students**: Happiness ≤ 2.5

### 📊 ML Metrics
- **Model Performance**
  - HighStressFlag prediction accuracy
  - LowConfidenceFlag prediction accuracy
  - LowHappinessFlag prediction accuracy
- **Confusion Matrices**
  - True Positives (TP)
  - False Positives (FP)
  - False Negatives (FN)
  - True Negatives (TN)
- Model comparison charts

---

## 🔌 API Endpoints

| Endpoint | Method | Returns |
|----------|--------|---------|
| `/api/health` | GET | Server health status |
| `/api/overview` | GET | Class-wide statistics |
| `/api/students` | GET | All students list |
| `/api/student/<name>` | GET | Specific student details |
| `/api/clusters` | GET | Cluster analysis |
| `/api/metrics` | GET | ML model metrics |
| `/api/high-confidence` | GET | High confidence students |
| `/api/low-confidence` | GET | Low confidence students |
| `/api/high-stress` | GET | High stress students |
| `/api/low-happiness` | GET | Low happiness students |
| `/api/plot/<name>` | GET | Student profile plot (base64) |

### Example API Call
```bash
curl http://localhost:5000/api/overview
```

---

## 🛠️ Troubleshooting

| Issue | Solution |
|-------|----------|
| **Backend won't start** | Check Python path: `where python` |
| **Frontend won't load** | Check Node.js: `where node` |
| **"outputs" folder not found** | Run `analyze_psychometric.py` first |
| **Port 3000 already in use** | Kill process: `netstat -ano \| findstr :3000` |
| **Port 5000 already in use** | Kill process: `netstat -ano \| findstr :5000` |
| **CORS errors** | Restart both backend and frontend |
| **CSS not loading** | Clear browser cache (Ctrl+Shift+Delete) |
| **Data not showing** | Check if CSV files exist in `outputs/` |

---

## 🔧 Configuration

### Change Server Ports

**Backend** (`web/backend/run.py`):
```python
app.run(debug=True, host='127.0.0.1', port=5001)  # Change port here
```

**Frontend** (`web/frontend/package.json`):
```json
"proxy": "http://localhost:5001"  // Must match backend port
```

### Environment Variables
Copy `backend/.env.example` to `backend/.env` and customize:
```
FLASK_ENV=development
SERVER_PORT=5000
OUTPUT_DIR=../outputs
```

---

## 📦 Technologies Used

### Backend
- **Flask** - Web framework
- **Flask-CORS** - Cross-origin requests
- **Pandas** - Data processing
- **NumPy** - Numerical computing
- **Scikit-learn** - Machine learning

### Frontend
- **React 18** - UI framework
- **Axios** - HTTP client
- **Recharts** - Data visualization
- **CSS3** - Styling

### Data Processing
- **Pandas** - CSV reading/processing
- **Scikit-learn** - PCA, KMeans clustering
- **Matplotlib** - Chart generation

---

## 💾 Data Flow

```
data.csv
   ↓
[analyze_psychometric.py]
   ↓
outputs/ (CSV files + plots)
   ↓
[Flask Backend - data_loader.py]
   ↓
[API Endpoints]
   ↓
[React Frontend]
   ↓
[Interactive Dashboard]
```

---

## 📚 File Descriptions

### Backend Files
- **`app/__init__.py`** - Flask app initialization
- **`app/data_loader.py`** - Loads and processes CSV data
- **`app/routes/api.py`** - All REST API endpoints
- **`run.py`** - Server entry point

### Frontend Files
- **`src/App.js`** - Main app component with routing
- **`src/pages/Dashboard.js`** - Main dashboard view
- **`src/pages/StudentsList.js`** - Student browser
- **`src/pages/StudentDetail.js`** - Individual student view
- **`src/pages/ClassInsights.js`** - Class analysis
- **`src/pages/ModelMetrics.js`** - ML metrics
- **`src/components/Navigation.js`** - Top navigation
- **`src/components/Charts.js`** - Recharts components

---

## 🚀 Production Deployment

For production use:

1. **Build frontend**:
   ```powershell
   cd web/frontend
   npm run build
   ```

2. **Use production server** (Gunicorn for Flask):
   ```powershell
   pip install gunicorn
   gunicorn -w 4 -b 0.0.0.0:5000 run:app
   ```

3. **Configure HTTPS** and proper CORS settings

4. **Set environment variables** for security

5. **Use a reverse proxy** (Nginx/Apache)

---

## 📝 Notes

- The website automatically loads data from the `outputs/` folder
- Chart data is limited to first 15 students for performance
- All scores use a 1-5 Likert scale
- Percentiles are calculated relative to the class
- Recommendations are generated based on psychometric rules

---

## 🎓 About the Analysis

The psychometric analysis system measures three key constructs:

1. **Confidence** (Questions 1-30)
   - Direct: Q1-Q25
   - Reverse-scored: Q26-Q30

2. **Happiness** (Questions 31-60)
   - Direct: Q31-Q55
   - Reverse-scored: Q56-Q60

3. **Mental Pressure/Stress** (Questions 61-90)
   - Direct: Q61-Q85
   - Reverse-scored: Q86-Q90

Machine learning models predict risk flags based on these scores.

---

## 📞 Support

For detailed documentation, see:
- `web/README.md` - Full documentation
- `web/QUICKSTART.md` - Quick start guide
- Main project `README.md` - Analysis documentation

---

**Happy analyzing! 🎉**
