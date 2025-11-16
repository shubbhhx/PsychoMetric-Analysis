import React, { useState } from 'react';
import './App.css';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import StudentsList from './pages/StudentsList';
import StudentDetail from './pages/StudentDetail';
import ClassInsights from './pages/ClassInsights';
import ModelMetrics from './pages/ModelMetrics';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedStudent, setSelectedStudent] = useState(null);

  const handleNavigate = (page, student = null) => {
    setCurrentPage(page);
    if (student) setSelectedStudent(student);
  };

  return (
    <div className="App">
      <Navigation onNavigate={handleNavigate} />
      <main className="main-content">
        {currentPage === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
        {currentPage === 'students' && <StudentsList onNavigate={handleNavigate} />}
        {currentPage === 'student-detail' && <StudentDetail student={selectedStudent} onNavigate={handleNavigate} />}
        {currentPage === 'class-insights' && <ClassInsights />}
        {currentPage === 'metrics' && <ModelMetrics />}
      </main>
    </div>
  );
}

export default App;
