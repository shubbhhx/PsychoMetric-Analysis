import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './ModelMetrics.css';

function ModelMetrics() {
  const [metrics, setMetrics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await axios.get('/api/metrics');
        setMetrics(response.data.metrics);
      } catch (error) {
        console.error('Error fetching metrics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading model metrics...</p>
      </div>
    );
  }

  const chartData = metrics.map(m => ({
    name: m.label.replace('Flag', ''),
    accuracy: m.accuracy ? (m.accuracy * 100).toFixed(1) : 0,
    tp: m.tp || 0,
    fp: m.fp || 0,
    tn: m.tn || 0,
    fn: m.fn || 0,
  }));

  return (
    <div className="metrics-page">
      <h1 className="page-title">ML Model Performance Metrics</h1>

      <div className="card">
        <h3 className="card-title">📊 Model Accuracy Comparison</h3>
        <p className="card-subtitle">Performance of prediction models on test set</p>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis domain={[0, 100]} />
            <Tooltip formatter={(value) => `${value}%`} />
            <Legend />
            <Bar dataKey="accuracy" fill="#3498db" name="Accuracy (%)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-3">
        {metrics.map((metric, idx) => (
          <div key={idx} className="card">
            <h3 className="card-title">{metric.label}</h3>
            <div className="metric-details">
              <div className="metric-row">
                <span className="metric-label">Accuracy:</span>
                <span className="metric-value">
                  {metric.accuracy ? `${(metric.accuracy * 100).toFixed(1)}%` : 'N/A'}
                </span>
              </div>

              <h4 className="confusion-title">Confusion Matrix</h4>
              <div className="confusion-matrix">
                <div className="matrix-cell tp">
                  <span className="matrix-label">TP</span>
                  <span className="matrix-value">{Math.round(metric.tp || 0)}</span>
                </div>
                <div className="matrix-cell fp">
                  <span className="matrix-label">FP</span>
                  <span className="matrix-value">{Math.round(metric.fp || 0)}</span>
                </div>
                <div className="matrix-cell fn">
                  <span className="matrix-label">FN</span>
                  <span className="matrix-value">{Math.round(metric.fn || 0)}</span>
                </div>
                <div className="matrix-cell tn">
                  <span className="matrix-label">TN</span>
                  <span className="matrix-value">{Math.round(metric.tn || 0)}</span>
                </div>
              </div>

              <div className="metric-description">
                <p><strong>TP:</strong> True Positives (correctly identified)</p>
                <p><strong>FP:</strong> False Positives (incorrectly flagged)</p>
                <p><strong>FN:</strong> False Negatives (missed cases)</p>
                <p><strong>TN:</strong> True Negatives (correctly not flagged)</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="card-title">ℹ️ About These Metrics</h3>
        <div className="info-section">
          <p>
            These machine learning models were trained to predict three key conditions based on student psychometric responses:
          </p>
          <ul>
            <li><strong>High Stress Flag:</strong> Predicts students with mental pressure ≥ 4.0</li>
            <li><strong>Low Confidence Flag:</strong> Predicts students with confidence ≤ 2.5</li>
            <li><strong>Low Happiness Flag:</strong> Predicts students with happiness ≤ 2.5</li>
          </ul>
          <p>
            The models use Logistic Regression with class balancing to handle imbalanced datasets. All metrics are computed on a held-out 30% test set.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ModelMetrics;
