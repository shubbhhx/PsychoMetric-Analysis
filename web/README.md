# Psychometric Analysis Website

A full-stack web application for visualizing and analyzing psychometric data from student surveys. The system provides interactive dashboards, student profiles, class insights, and ML model performance metrics.

## Features

✅ **Interactive Dashboard** - Overview of key metrics and trends
✅ **Student Management** - Browse, search, and filter students
✅ **Individual Profiles** - Detailed analysis for each student with personalized recommendations
✅ **Class Insights** - Cluster analysis, group comparisons, and trend identification
✅ **ML Metrics** - Model performance visualization and confusion matrices
✅ **Responsive Design** - Works on desktop and tablet devices
✅ **Real-time Charts** - Interactive visualizations with Recharts

## Project Structure

```
web/
├── backend/
│   ├── app/
│   │   ├── __init__.py          # Flask app factory
│   │   ├── data_loader.py       # Data loading and processing
│   │   └── routes/
│   │       ├── __init__.py
│   │       └── api.py           # API endpoints
│   ├── run.py                   # Backend entry point
│   └── requirements.txt         # Python dependencies
│
└── frontend/
    ├── public/
    │   └── index.html           # HTML template
    ├── src/
    │   ├── components/
    │   │   ├── Navigation.js    # Top navigation
    │   │   ├── Navigation.css
    │   │   └── Charts.js        # Recharts components
    │   ├── pages/
    │   │   ├── Dashboard.js     # Main dashboard
    │   │   ├── StudentsList.js  # Students list view
    │   │   ├── StudentDetail.js # Individual student details
    │   │   ├── ClassInsights.js # Class-level analysis
    │   │   ├── ModelMetrics.js  # ML metrics visualization
    │   │   └── *.css            # Page styles
    │   ├── App.js               # Main App component
    │   ├── App.css              # Global styles
    │   ├── index.js             # React entry point
    │   └── index.css
    ├── package.json             # Node dependencies
    └── .gitignore
```

## Installation & Setup

### Prerequisites

- **Python 3.8+** with pip
- **Node.js 14+** with npm
- **Git** (optional)

### Backend Setup

1. **Navigate to backend folder**:
   ```powershell
   cd web\backend
   ```

2. **Create virtual environment**:
   ```powershell
   python -m venv .venv
   .\\.venv\\Scripts\\Activate.ps1
   ```

3. **Install dependencies**:
   ```powershell
   pip install -r requirements.txt
   ```

4. **Run the Flask server**:
   ```powershell
   python run.py
   ```

   The backend will start on `http://localhost:5000`

### Frontend Setup

**In a new terminal/PowerShell window**:

1. **Navigate to frontend folder**:
   ```powershell
   cd web\frontend
   ```

2. **Install dependencies**:
   ```powershell
   npm install
   ```

3. **Start React development server**:
   ```powershell
   npm start
   ```

   The frontend will automatically open at `http://localhost:3000`

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/overview` | GET | Class overview statistics |
| `/api/students` | GET | List all students |
| `/api/student/<name>` | GET | Get specific student details |
| `/api/clusters` | GET | Cluster analysis |
| `/api/metrics` | GET | ML model metrics |
| `/api/high-confidence` | GET | High confidence students |
| `/api/low-confidence` | GET | Low confidence students |
| `/api/high-stress` | GET | High stress students |
| `/api/low-happiness` | GET | Low happiness students |
| `/api/plot/<name>` | GET | Student profile plot image |

## How to Use

### Dashboard
- View class-wide statistics
- See average confidence, happiness, and mental pressure
- Identify students at risk (high stress, low confidence, low happiness)
- Quick links to detailed views

### Students Page
- Browse all students
- Search by name
- Filter by risk category
- Click "View" to see detailed profile

### Student Profile
- View individual scores with percentile rankings
- See personalized recommendations based on psychometric patterns
- View student's cluster membership
- Display student profile chart

### Class Insights
- **Clusters**: View psychometric clusters with member lists
- **High Confidence**: Students with confidence ≥ 4.0
- **Low Confidence**: Students with confidence ≤ 2.5
- **High Stress**: Students with mental pressure ≥ 4.0
- **Low Happiness**: Students with happiness ≤ 2.5

### ML Metrics
- Model accuracy for three prediction tasks
- Confusion matrices (TP, FP, FN, TN)
- Performance comparison across models
- Details about model training and validation

## Data Files

The website expects the following files in the `outputs/` directory:

- `class_insights.csv` - Main class data with all computed metrics
- `student_scores.csv` - Per-student average scores
- `model_metrics.csv` - ML model performance
- `high_confidence.csv` - High confidence students
- `low_confidence.csv` - Low confidence students
- `high_stress.csv` - High stress students
- `low_happiness.csv` - Low happiness students
- `plots/` - Directory containing student profile images

Run the main analysis script first:
```powershell
python analyze_psychometric.py
```

## Troubleshooting

### Backend not connecting
- Ensure backend is running on port 5000
- Check that `outputs/` folder exists with CSV files
- Verify all required CSV files are present

### Frontend not loading
- Clear browser cache (Ctrl+Shift+Delete)
- Check Node.js is installed: `node --version`
- Reinstall node_modules: `rm -r node_modules` then `npm install`

### Missing data error
- Run `analyze_psychometric.py` first
- Verify `data.csv` is in the root directory
- Ensure output files were generated correctly

### CORS errors
- Backend should already have CORS enabled
- Check Flask is running with CORS support
- Restart both frontend and backend

## Customization

### Change Server Port
**Backend** (`web/backend/run.py`):
```python
app.run(debug=True, host='127.0.0.1', port=5000)  # Change 5000
```

**Frontend** (`web/frontend/package.json`):
```json
"proxy": "http://localhost:5000"  // Must match backend port
```

### Add More Charts
Edit `web/frontend/src/components/Charts.js` to add new visualization components using Recharts.

### Style Customization
Modify CSS files in:
- `web/frontend/src/App.css` - Global styles
- `web/frontend/src/pages/*.css` - Page-specific styles
- `web/frontend/src/components/*.css` - Component styles

## Performance Tips

- The dashboard loads top 15 students by default for faster rendering
- Large class sizes may need pagination added
- Consider caching API responses in production

## Production Deployment

For production deployment:

1. **Build frontend**:
   ```powershell
   cd web/frontend
   npm run build
   ```

2. **Configure backend for production** in `run.py`
3. **Use production WSGI server** (e.g., Gunicorn)
4. **Set environment variables** for security
5. **Enable HTTPS** and proper CORS settings

## Technologies Used

- **Backend**: Flask, Flask-CORS, Pandas, Scikit-learn, NumPy
- **Frontend**: React 18, Axios, Recharts, CSS3
- **Data Processing**: Pandas, Scikit-learn (PCA, KMeans)
- **Visualization**: Matplotlib, Recharts

## License

This project is part of the Psychometric Analysis Pipeline. All rights reserved.

## Support

For issues or questions, refer to the main `README.md` in the project root.
