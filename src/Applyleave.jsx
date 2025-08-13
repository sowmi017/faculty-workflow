import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./home.css"; 

const ApplyLeave = () => {
  const [leaveDetails, setLeaveDetails] = useState([]);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [event, setEvent] = useState("");
  const [reason, setReason] = useState("");
  const [file, setFile] = useState(null);

  // Load stored leave details from localStorage
  useEffect(() => {
    const storedLeaves = JSON.parse(localStorage.getItem("leaveDetails")) || [];
    setLeaveDetails(storedLeaves);
  }, []);

  // Save leave details to localStorage
  useEffect(() => {
    localStorage.setItem("leaveDetails", JSON.stringify(leaveDetails));
  }, [leaveDetails]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!startDate || !event || !reason) {
      alert("Please fill all required fields!");
      return;
    }

    const newLeave = {
      id: leaveDetails.length + 1,
      startDate: startDate.toLocaleDateString(),
      endDate: endDate ? endDate.toLocaleDateString() : startDate.toLocaleDateString(),
      event,
      reason,
      file: file ? file.name : "N/A",
    };

    setLeaveDetails([...leaveDetails, newLeave]);
    resetForm();
  };

  const handleDelete = (id) => {
    const updatedLeaves = leaveDetails.filter((leave) => leave.id !== id);
    setLeaveDetails(updatedLeaves);
  };

  const resetForm = () => {
    setStartDate(null);
    setEndDate(null);
    setEvent("");
    setReason("");
    setFile(null);
  };

  return (
    <div className="home">
      {/* Sidebar */}
      <aside className="sidebar">
        <ul className="menu">
          <li><a className="menu-link" href="/">Dashboard</a></li>
          <li><a className="menu-link" href="/attendance">Attendance</a></li>
          <li><a className="menu-link" href="/apply-leave">Apply Leave</a></li>
          <li><a className="menu-link" href="/calendar">Calendar</a></li>
          <li><a className="menu-link" href="/message">Message</a></li>
          <li><a className="menu-link" href="/meeting">Meeting</a></li>
        </ul>
        <button className="logout-button">Logout</button>
      </aside>

      {/* Main Content */}
      <div className="content">
        <header className="header">
          <h1>Apply Leave</h1>
        </header>

        <main className="main">
          {/* Leave Application Form */}
          <form className="apply-leave-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Start Date:</label>
              <DatePicker
                selected={startDate}
                onChange={(date) => setStartDate(date)}
                dateFormat="yyyy-MM-dd"
                placeholderText="Select start date"
                required
              />
            </div>

            <div className="form-group">
              <label>End Date (Optional):</label>
              <DatePicker
                selected={endDate}
                onChange={(date) => setEndDate(date)}
                dateFormat="yyyy-MM-dd"
                placeholderText="Select end date"
                minDate={startDate}
              />
            </div>

            <div className="form-group">
              <label>Event:</label>
              <input
                type="text"
                value={event}
                onChange={(e) => setEvent(e.target.value)}
                placeholder="Enter event name"
                required
              />
            </div>

            <div className="form-group">
              <label>Reason:</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Enter reason for leave"
                required
              ></textarea>
            </div>

            <div className="form-group">
              <label>Upload File (Optional):</label>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.doc,.docx"
                onChange={(e) => setFile(e.target.files[0])}
              />
            </div>

            <button type="submit" className="submit-button">Apply Leave</button>
          </form>

          {/* List of Applied Leaves */}
          {leaveDetails.length > 0 && (
            <div className="leave-summary">
              <h2>Applied Leaves</h2>
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Event</th>
                    <th>Reason</th>
                    <th>File</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leaveDetails.map((leave) => (
                    <tr key={leave.id}>
                      <td>{leave.id}</td>
                      <td>{leave.startDate}</td>
                      <td>{leave.endDate}</td>
                      <td>{leave.event}</td>
                      <td>{leave.reason}</td>
                      <td>{leave.file !== "N/A" ? <a href="#">{leave.file}</a> : "N/A"}</td>
                      <td>
                        <button className="delete-button" onClick={() => handleDelete(leave.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>

        <footer className="footer">
          <p>College ID: stellamariscollege@edu.in | Phone: 044-28111987</p>
        </footer>
      </div>
    </div>
  );
};

export default ApplyLeave;
