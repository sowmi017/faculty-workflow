import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login"; 
import Home from "./Home"; 
import Dashboard from "./Dashboard"; 
import Attendance from "./Attendance"; 
import Calendar from "./Calendar"; 
import ApplyLeave from "./ApplyLeave";
import Message from "./Message"; // Import the Message component
import Meeting from "./Meeting"; // Import the Meeting component
import "./Home.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} /> {/* Default login page */}
        <Route path="/home" element={<Home />} /> {/* Home page */}
        <Route path="/dashboard" element={<Dashboard />} /> {/* Dashboard page */}
        <Route path="/attendance" element={<Attendance />} /> {/* Attendance page */}
        <Route path="/calendar" element={<Calendar />} /> {/* Calendar page */}
        <Route path="/apply-leave" element={<ApplyLeave />} /> {/* Apply Leave page */}
        <Route path="/message" element={<Message />} /> {/* Message page */}
        <Route path="/meeting" element={<Meeting />} /> {/* Meeting page */}

      </Routes>
    </BrowserRouter>
</React.StrictMode>
);
