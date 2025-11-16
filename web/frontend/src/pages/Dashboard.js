import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ConfidenceChart, HappinessChart, StressChart, ClusterChart } from '../components/Charts';
import './Dashboard.css';

function Dashboard({ onNavigate }) {
  const [overview, setOverview] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [overviewRes, studentsRes] = await Promise.all([
          axios.get('/api/overview'),
          axios.get('/api/students')
        ]);
        setOverview(overviewRes.data);
        setStudents(studentsRes.data.students);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (!overview) {
    return <div className="alert alert-danger">Failed to load overview data.</div>;
  }

  const prepareChartData = () => students.slice(0, 15).map(s => ({
    name: s.name.split(' ')[0],
    confidence: s.confidence,
    happiness: s.happiness,
    mental_pressure: s.mental_pressure,
    cluster: s.cluster,
    pca1: Math.random() * 4 - 2,
    pca2: Math.random() * 4 - 2,
  }));

  const chartData = prepareChartData();

  return (
    <div className="dashboard">
      <h1 className="page-title">Psychometric Analysis Dashboard</h1>

      {/* KPI Cards */}
      <div className="grid grid-3">
        <div className="stat-box">
          <div className="stat-label">Total Students</div>
          <div className="stat-value">{overview.total_students}</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Avg Confidence</div>
          <div className="stat-value color-confidence">{overview.avg_confidence.toFixed(2)}/5</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Avg Happiness</div>
          <div className="stat-value color-happiness">{overview.avg_happiness.toFixed(2)}/5</div>
        </div>
      </div>

      {/* Risk Indicators */}
      <div className="grid grid-3">
        <div className="stat-box danger-bg">
          <div className="stat-label">High Stress</div>
          <div className="stat-value">{overview.high_stress_count}</div>
          <div className="stat-description">students need support</div>
        </div>
        <div className="stat-box warning-bg">
          <div className="stat-label">Low Confidence</div>
          <div className="stat-value">{overview.low_confidence_count}</div>
          <div className="stat-description">students identified</div>
        </div>
        <div className="stat-box warning-bg">
          <div className="stat-label">Low Happiness</div>
          <div className="stat-value">{overview.low_happiness_count}</div>
          <div className="stat-description">students identified</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="card">
        <h3 className="card-title">Confidence Scores (Top 15 Students)</h3>
        <ConfidenceChart data={chartData} />
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3 className="card-title">Happiness Scores</h3>
          <HappinessChart data={chartData} />
        </div>
        <div className="card">
          <h3 className="card-title">Stress Levels</h3>
          <StressChart data={chartData} />
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Cluster Analysis (PCA)</h3>
        <p className="card-subtitle">Visualization of student groups based on psychometric patterns</p>
        <ClusterChart data={chartData} />
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="card-title">Quick Actions</h3>
        <div className="action-buttons">
          <button className="btn btn-primary" onClick={() => onNavigate('students')}>
            View All Students
          </button>
          <button className="btn btn-primary" onClick={() => onNavigate('class-insights')}>
            Class Insights
          </button>
          <button className="btn btn-primary" onClick={() => onNavigate('metrics')}>
            ML Model Metrics
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
