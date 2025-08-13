import React from "react";
import { Link } from "react-router-dom";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import "./home.css";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const Dashboard = () => {
  // Data for Bar Chart
  const barData = {
    labels: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    datasets: [
      {
        label: "Attendance (%)",
        data: [95, 90, 85, 88, 92],
        backgroundColor: "#5568c3",
      },
    ],
  };

  // Data for Doughnut Chart
  const doughnutData = {
    labels: ["Completed", "Pending", "Rejected"],
    datasets: [
      {
        data: [60, 30, 10],
        backgroundColor: ["#4CAF50", "#FF9800", "#F44336"],
      },
    ],
  };

  return (
    <div className="home">
      {/* Sidebar */}
      <aside className="sidebar">
        <ul className="menu">
          <li>
            <Link className="menu-link" to="/dashboard">
              Dashboard
            </Link>
          </li>
          <li>
            <Link className="menu-link" to="/attendance">
              Attendance
            </Link>
          </li>
          <li>
            <Link className="menu-link" to="/calendar">
              Calendar
            </Link>
          </li>
          <li>
            <Link className="menu-link" to="/apply-leave">
              Apply Leave
            </Link>
              <li><Link className="menu-link" to="/message">Message</Link></li>
             <li><Link className="menu-link" to="/meeting">Meeting</Link></li>
          </li>
        </ul>
        <button className="logout-button">Logout</button>
      </aside>

      {/* Main Content */}
      <div className="content">
        <header className="header">
          <h1>Dashboard</h1>
        </header>
        <main className="main">
          <div className="dashboard-widgets">
            {/* Metrics */}
            <div className="widget">
              <h2>Total Attendance</h2>
              <p>92%</p>
            </div>
            <div className="widget">
              <h2>Pending Leaves</h2>
              <p>3 Requests</p>
            </div>
            <div className="widget">
              <h2>Upcoming Meetings</h2>
              <p>2 Scheduled</p>
            </div>
          </div>

          {/* Visualization */}
          <div className="visualization">
            <div className="chart-container">
              <h3>Weekly Attendance</h3>
              <Bar data={barData} />
            </div>
            <div className="chart-container">
              <h3>Leave Status</h3>
              <Doughnut data={doughnutData} />
            </div>
          </div>
        </main>
        <footer className="footer">
        <p>College ID: stellamariscollege@edu.in | Phone: 044-28111987</p>
        </footer>
      </div>
    </div>
  );
};

export default Dashboard;
