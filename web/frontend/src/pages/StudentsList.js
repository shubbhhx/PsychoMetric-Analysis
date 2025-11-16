import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './StudentsList.css';

function StudentsList({ onNavigate }) {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get('/api/students');
        setStudents(response.data.students);
        setFilteredStudents(response.data.students);
      } catch (error) {
        console.error('Error fetching students:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  useEffect(() => {
    let filtered = students;

    // Apply search
    if (searchTerm) {
      filtered = filtered.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply filter
    switch (filterType) {
      case 'high-stress':
        filtered = filtered.filter(s => s.high_stress === 1);
        break;
      case 'low-confidence':
        filtered = filtered.filter(s => s.low_confidence === 1);
        break;
      case 'low-happiness':
        filtered = filtered.filter(s => s.low_happiness === 1);
        break;
      default:
        break;
    }

    setFilteredStudents(filtered);
  }, [searchTerm, filterType, students]);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading students...</p>
      </div>
    );
  }

  return (
    <div className="students-page">
      <h1 className="page-title">All Students</h1>

      <div className="card">
        <div className="filter-section">
          <input
            type="text"
            className="search-input"
            placeholder="Search student name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="filter-select"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">All Students</option>
            <option value="high-stress">High Stress</option>
            <option value="low-confidence">Low Confidence</option>
            <option value="low-happiness">Low Happiness</option>
          </select>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Confidence</th>
              <th>Happiness</th>
              <th>Mental Pressure</th>
              <th>Cluster</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student, index) => (
              <tr key={index}>
                <td className="name-cell">{student.name}</td>
                <td>
                  <span className="score-badge" style={{ backgroundColor: '#4F81BD' }}>
                    {student.confidence.toFixed(2)}
                  </span>
                </td>
                <td>
                  <span className="score-badge" style={{ backgroundColor: '#9BBB59' }}>
                    {student.happiness.toFixed(2)}
                  </span>
                </td>
                <td>
                  <span className="score-badge" style={{ backgroundColor: '#C0504D' }}>
                    {student.mental_pressure.toFixed(2)}
                  </span>
                </td>
                <td>
                  <span className="badge badge-info">Cluster {student.cluster}</span>
                </td>
                <td>
                  <div className="status-badges">
                    {student.high_stress === 1 && (
                      <span className="badge badge-danger">🔴 Stress</span>
                    )}
                    {student.low_confidence === 1 && (
                      <span className="badge badge-warning">⚠️ Low Conf</span>
                    )}
                    {student.low_happiness === 1 && (
                      <span className="badge badge-warning">😟 Low Happy</span>
                    )}
                  </div>
                </td>
                <td>
                  <button
                    className="btn btn-small btn-primary"
                    onClick={() => {
                      onNavigate('student-detail', student);
                    }}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredStudents.length === 0 && (
          <div className="no-results">No students found matching your criteria.</div>
        )}
      </div>

      <div className="pagination-info">
        Showing {filteredStudents.length} of {students.length} students
      </div>
    </div>
  );
}

export default StudentsList;
