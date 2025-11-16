import React from 'react';
import './Navigation.css';

function Navigation({ onNavigate }) {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo" onClick={() => onNavigate('dashboard')}>
          <span className="logo-icon">📊</span>
          <span>Psychometric Dashboard</span>
        </div>
        <ul className="nav-menu">
          <li className="nav-item">
            <button className="nav-link" onClick={() => onNavigate('dashboard')}>
              Dashboard
            </button>
          </li>
          <li className="nav-item">
            <button className="nav-link" onClick={() => onNavigate('students')}>
              Students
            </button>
          </li>
          <li className="nav-item">
            <button className="nav-link" onClick={() => onNavigate('class-insights')}>
              Class Insights
            </button>
          </li>
          <li className="nav-item">
            <button className="nav-link" onClick={() => onNavigate('metrics')}>
              ML Metrics
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;
