import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './StudentDetail.css';

function StudentDetail({ student, onNavigate }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [plotImage, setPlotImage] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const response = await axios.get(`/api/student/${student.name}`);
        setDetails(response.data);

        // Try to fetch plot image
        try {
          const plotRes = await axios.get(`/api/plot/${student.name}`);
          setPlotImage(plotRes.data.plot);
        } catch (e) {
          console.log('Plot not available');
        }
      } catch (error) {
        console.error('Error fetching student details:', error);
      } finally {
        setLoading(false);
      }
    };

    if (student) {
      fetchDetails();
    }
  }, [student]);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading student details...</p>
      </div>
    );
  }

  if (!details) {
    return (
      <div className="alert alert-danger">
        Failed to load student details.
        <button className="btn btn-secondary" onClick={() => onNavigate('students')}>
          Back to Students
        </button>
      </div>
    );
  }

  return (
    <div className="student-detail">
      <button className="btn btn-secondary btn-back" onClick={() => onNavigate('students')}>
        ← Back to Students
      </button>

      <h1 className="page-title">{details.name}</h1>

      {/* Flags and Status */}
      {(details.high_stress_flag || details.low_confidence_flag || details.low_happiness_flag) && (
        <div className="alert alert-warning">
          <strong>⚠️ Attention Required:</strong>
          {details.high_stress_flag && ' This student shows high stress levels.'}
          {details.low_confidence_flag && ' This student has low confidence.'}
          {details.low_happiness_flag && ' This student reports low happiness.'}
        </div>
      )}

      {!details.high_stress_flag && !details.low_confidence_flag && !details.low_happiness_flag && (
        <div className="alert alert-success">
          ✅ This student is showing healthy psychometric patterns.
        </div>
      )}

      {/* Main Scores */}
      <div className="grid grid-3">
        <div className="score-card confidence">
          <div className="score-label">Confidence</div>
          <div className="score-main">{details.confidence.toFixed(2)}</div>
          <div className="score-percentile">
            {Math.round(details.confidence_percentile)}th percentile
          </div>
          <div className="score-bar">
            <div className="bar" style={{ width: `${(details.confidence / 5) * 100}%` }}></div>
          </div>
        </div>

        <div className="score-card happiness">
          <div className="score-label">Happiness</div>
          <div className="score-main">{details.happiness.toFixed(2)}</div>
          <div className="score-percentile">
            {Math.round(details.happiness_percentile)}th percentile
          </div>
          <div className="score-bar">
            <div className="bar" style={{ width: `${(details.happiness / 5) * 100}%` }}></div>
          </div>
        </div>

        <div className="score-card pressure">
          <div className="score-label">Mental Pressure</div>
          <div className="score-main">{details.mental_pressure.toFixed(2)}</div>
          <div className="score-percentile">
            {Math.round(details.mental_pressure_percentile)}th percentile
          </div>
          <div className="score-bar">
            <div className="bar" style={{ width: `${(details.mental_pressure / 5) * 100}%` }}></div>
          </div>
        </div>
      </div>

      {/* Recommendation */}
      <div className="card">
        <h3 className="card-title">📋 Personalized Recommendation</h3>
        <p className="recommendation-text">{details.suggestion}</p>
      </div>

      {/* Plot Image */}
      {plotImage && (
        <div className="card">
          <h3 className="card-title">Student Profile Chart</h3>
          <div className="plot-container">
            <img src={`data:image/png;base64,${plotImage}`} alt={`${details.name} profile`} />
          </div>
        </div>
      )}

      {/* Cluster Information */}
      <div className="grid grid-2">
        <div className="card">
          <h3 className="card-title">Cluster Membership</h3>
          <div className="cluster-info">
            <div className="cluster-badge">Cluster {details.cluster}</div>
            <p>This student belongs to cluster {details.cluster}, representing a distinct psychometric profile group.</p>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">PCA Coordinates</h3>
          <div className="pca-info">
            <div className="pca-coord">
              <span className="pca-label">PC1:</span>
              <span className="pca-value">{details.pca1.toFixed(3)}</span>
            </div>
            <div className="pca-coord">
              <span className="pca-label">PC2:</span>
              <span className="pca-value">{details.pca2.toFixed(3)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDetail;
