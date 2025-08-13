import React from 'react';
import { Link, Routes, Route } from 'react-router-dom';
import Dashboard from './Dashboard'; 
import './home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Sidebar */}
      <aside className="sidebar">
        <ul className="menu">
          <li><Link className="menu-link" to="/dashboard">Dashboard</Link></li>
          <li><Link className="menu-link" to="/attendance">Attendance</Link></li>
          <li><Link className="menu-link" to="/apply-leave">Apply Leave</Link></li>
          <li><Link className="menu-link" to="/calendar">Calendar</Link></li>
          <li><Link className="menu-link" to="/message">Message</Link></li>
          <li><Link className="menu-link" to="/meeting">Meeting</Link></li>
        </ul>
        <button className="logout-button">Logout</button>
      </aside>

      {/* Main Content */}
      <div className="content">
        {/* Header */}
        <header className="header">
          <div className="faculty-info">
            <img 
              src="https://via.placeholder.com/50" 
              alt="Faculty" 
              className="faculty-image" 
            />
            <span>Faculty ID: F12345</span>
          </div>
          <h1>Welcome to the Faculty Portal</h1>
        </header>

        {/* Instructions Section */}
        <section className="instructions">
          <h2>General Instructions for Faculty</h2>
          <ol>
            <li>Use the sidebar menu to navigate to different sections like Dashboard, Attendance, Apply Leave, etc.</li>
            <li>Ensure to log out after completing your session for security purposes.</li>
            <li>Check the Calendar section for important dates and events.</li>
            <li>Use the Message section to communicate with administration or colleagues.</li>
            <li>Apply for leaves using the Apply Leave section and track their status.</li>
            <li>Attend scheduled meetings via the Meeting section.</li>
            <li>Update your personal details in the Dashboard, if required.</li>
          </ol>
        </section>

        {/* Routes */}
        <main className="main">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/attendance" element={<div>Attendance Page Content</div>} />
            <Route path="/apply-leave" element={<div>Apply Leave Page Content</div>} />
            <Route path="/calendar" element={<div>Calendar Page Content</div>} />
            <Route path="/message" element={<div>Message Page Content</div>} />
            <Route path="/meeting" element={<div>Meeting Page Content</div>} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="footer">
          <p>College ID: stellamariscollege@edu.in | Phone: 044-28111987 </p>
        </footer>
      </div>
    </div>
  );
};

export default Home;
