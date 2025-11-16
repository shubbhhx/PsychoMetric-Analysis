import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ClassInsights.css';

function ClassInsights() {
  const [clusters, setClusters] = useState([]);
  const [highConfidence, setHighConfidence] = useState([]);
  const [lowConfidence, setLowConfidence] = useState([]);
  const [highStress, setHighStress] = useState([]);
  const [lowHappiness, setLowHappiness] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('clusters');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [clustersRes, highConfRes, lowConfRes, highStressRes, lowHappyRes] = await Promise.all([
          axios.get('/api/clusters'),
          axios.get('/api/high-confidence'),
          axios.get('/api/low-confidence'),
          axios.get('/api/high-stress'),
          axios.get('/api/low-happiness'),
        ]);

        setClusters(clustersRes.data.clusters);
        setHighConfidence(highConfRes.data.students);
        setLowConfidence(lowConfRes.data.students);
        setHighStress(highStressRes.data.students);
        setLowHappiness(lowHappyRes.data.students);
      } catch (error) {
        console.error('Error fetching insights:', error);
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
        <p>Loading class insights...</p>
      </div>
    );
  }

  return (
    <div className="class-insights">
      <h1 className="page-title">Class Insights & Analysis</h1>

      <div className="tabs">
        <button
          className={`tab-button ${activeTab === 'clusters' ? 'active' : ''}`}
          onClick={() => setActiveTab('clusters')}
        >
          Cluster Analysis
        </button>
        <button
          className={`tab-button ${activeTab === 'high-confidence' ? 'active' : ''}`}
          onClick={() => setActiveTab('high-confidence')}
        >
          High Confidence ({highConfidence.length})
        </button>
        <button
          className={`tab-button ${activeTab === 'low-confidence' ? 'active' : ''}`}
          onClick={() => setActiveTab('low-confidence')}
        >
          Low Confidence ({lowConfidence.length})
        </button>
        <button
          className={`tab-button ${activeTab === 'high-stress' ? 'active' : ''}`}
          onClick={() => setActiveTab('high-stress')}
        >
          High Stress ({highStress.length})
        </button>
        <button
          className={`tab-button ${activeTab === 'low-happiness' ? 'active' : ''}`}
          onClick={() => setActiveTab('low-happiness')}
        >
          Low Happiness ({lowHappiness.length})
        </button>
      </div>

      {/* Cluster Analysis */}
      {activeTab === 'clusters' && (
        <div className="tab-content">
          <div className="grid">
            {clusters.map((cluster) => (
              <div key={cluster.cluster_id} className="card">
                <h3 className="card-title">Cluster {cluster.cluster_id}</h3>
                <div className="cluster-stats">
                  <div className="stat">
                    <span className="stat-label">Size</span>
                    <span className="stat-value">{cluster.size} students</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Avg Confidence</span>
                    <span className="stat-value color-confidence">{cluster.avg_confidence.toFixed(2)}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Avg Happiness</span>
                    <span className="stat-value color-happiness">{cluster.avg_happiness.toFixed(2)}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Avg Pressure</span>
                    <span className="stat-value color-pressure">{cluster.avg_mental_pressure.toFixed(2)}</span>
                  </div>
                </div>
                <div className="members-list">
                  <h4>Members:</h4>
                  <ul>
                    {cluster.members.map((member, idx) => (
                      <li key={idx}>{member}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* High Confidence */}
      {activeTab === 'high-confidence' && (
        <div className="tab-content">
          {highConfidence.length > 0 ? (
            <div className="card">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Confidence Score</th>
                    <th>Percentile</th>
                  </tr>
                </thead>
                <tbody>
                  {highConfidence.map((student, idx) => (
                    <tr key={idx}>
                      <td>{student.name}</td>
                      <td className="score-badge" style={{ backgroundColor: '#4F81BD', color: 'white' }}>
                        {student.confidence.toFixed(2)}
                      </td>
                      <td>{Math.round(student.percentile)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="alert alert-warning">No students with high confidence identified.</div>
          )}
        </div>
      )}

      {/* Low Confidence */}
      {activeTab === 'low-confidence' && (
        <div className="tab-content">
          {lowConfidence.length > 0 ? (
            <div className="card">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Confidence Score</th>
                    <th>Percentile</th>
                  </tr>
                </thead>
                <tbody>
                  {lowConfidence.map((student, idx) => (
                    <tr key={idx}>
                      <td>{student.name}</td>
                      <td className="score-badge" style={{ backgroundColor: '#e74c3c', color: 'white' }}>
                        {student.confidence.toFixed(2)}
                      </td>
                      <td>{Math.round(student.percentile)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="alert alert-success">No students with low confidence. Great!</div>
          )}
        </div>
      )}

      {/* High Stress */}
      {activeTab === 'high-stress' && (
        <div className="tab-content">
          {highStress.length > 0 ? (
            <div className="card">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Mental Pressure</th>
                    <th>Percentile</th>
                  </tr>
                </thead>
                <tbody>
                  {highStress.map((student, idx) => (
                    <tr key={idx}>
                      <td>{student.name}</td>
                      <td className="score-badge" style={{ backgroundColor: '#C0504D', color: 'white' }}>
                        {student.mental_pressure.toFixed(2)}
                      </td>
                      <td>{Math.round(student.percentile)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="alert alert-success">No students showing high stress levels.</div>
          )}
        </div>
      )}

      {/* Low Happiness */}
      {activeTab === 'low-happiness' && (
        <div className="tab-content">
          {lowHappiness.length > 0 ? (
            <div className="card">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Happiness Score</th>
                    <th>Percentile</th>
                  </tr>
                </thead>
                <tbody>
                  {lowHappiness.map((student, idx) => (
                    <tr key={idx}>
                      <td>{student.name}</td>
                      <td className="score-badge" style={{ backgroundColor: '#f39c12', color: 'white' }}>
                        {student.happiness.toFixed(2)}
                      </td>
                      <td>{Math.round(student.percentile)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="alert alert-success">No students reporting low happiness.</div>
          )}
        </div>
      )}
    </div>
  );
}

export default ClassInsights;
