import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./home.css";

const Meeting = () => {
  const [meetings, setMeetings] = useState([]);
  const [meetTitle, setMeetTitle] = useState("");
  const [meetDate, setMeetDate] = useState(null);
  const [meetTime, setMeetTime] = useState("");
  const [meetType, setMeetType] = useState("online"); // "online" for Google Meet, "offline" for in-college
  const [meetLink, setMeetLink] = useState("");
  const [meetLocation, setMeetLocation] = useState("");

  // Load stored meetings from localStorage
  useEffect(() => {
    const storedMeetings = JSON.parse(localStorage.getItem("meetings")) || [];
    setMeetings(storedMeetings);
  }, []);

  // Save meetings to localStorage
  useEffect(() => {
    localStorage.setItem("meetings", JSON.stringify(meetings));
  }, [meetings]);

  const handleCreateMeeting = () => {
    if (!meetTitle || !meetDate || !meetTime) {
      alert("Please enter all details!");
      return;
    }

    if (meetType === "online") {
      setMeetLink(`https://meet.google.com/new`);
    } else {
      setMeetLink(""); // No online link for in-person meetings
    }
  };

  const handleSaveMeeting = () => {
    if (!meetTitle || !meetDate || !meetTime || (meetType === "online" && !meetLink) || (meetType === "offline" && !meetLocation)) {
      alert("Please complete all fields before saving!");
      return;
    }

    const newMeeting = {
      id: meetings.length + 1,
      title: meetTitle,
      date: meetDate.toLocaleDateString(),
      time: meetTime,
      type: meetType,
      link: meetType === "online" ? meetLink : "",
      location: meetType === "offline" ? meetLocation : "",
    };

    setMeetings([...meetings, newMeeting]);
    setMeetTitle("");
    setMeetDate(null);
    setMeetTime("");
    setMeetLink("");
    setMeetLocation("");
  };

  const handleDelete = (id) => {
    const updatedMeetings = meetings.filter((meeting) => meeting.id !== id);
    setMeetings(updatedMeetings);
  };

  return (
    <div className="home">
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

      <div className="content">
        <header className="header">
          <h1>Meeting</h1>
        </header>

        <main className="main">
          <form className="meeting-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label>Meeting Title:</label>
              <input
                type="text"
                value={meetTitle}
                onChange={(e) => setMeetTitle(e.target.value)}
                placeholder="Enter meeting title"
                required
              />
            </div>

            <div className="form-group">
              <label>Meeting Date:</label>
              <DatePicker
                selected={meetDate}
                onChange={(date) => setMeetDate(date)}
                dateFormat="yyyy-MM-dd"
                placeholderText="Select meeting date"
                required
              />
            </div>

            <div className="form-group">
              <label>Meeting Time:</label>
              <input
                type="time"
                value={meetTime}
                onChange={(e) => setMeetTime(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Meeting Type:</label>
              <select value={meetType} onChange={(e) => setMeetType(e.target.value)}>
                <option value="online">Online (Google Meet)</option>
                <option value="offline">Offline (In-College)</option>
              </select>
            </div>

            {meetType === "offline" && (
              <div className="form-group">
                <label>Meeting Location:</label>
                <input
                  type="text"
                  value={meetLocation}
                  onChange={(e) => setMeetLocation(e.target.value)}
                  placeholder="Enter meeting location"
                  required
                />
              </div>
            )}

            {meetType === "online" && (
              <button type="button" className="submit-button" onClick={handleCreateMeeting}>
                Generate Google Meet Link
              </button>
            )}

            {meetLink && (
              <div className="meeting-link">
                <p>Meeting Link: <a href={meetLink} target="_blank" rel="noopener noreferrer">{meetLink}</a></p>
              </div>
            )}

            <button type="button" className="submit-button" onClick={handleSaveMeeting}>
              Save Meeting
            </button>
          </form>

          {meetings.length > 0 && (
            <div className="meeting-summary">
              <h2>Upcoming Meetings</h2>
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Type</th>
                    <th>Details</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {meetings.map((meeting) => (
                    <tr key={meeting.id}>
                      <td>{meeting.id}</td>
                      <td>{meeting.title}</td>
                      <td>{meeting.date}</td>
                      <td>{meeting.time}</td>
                      <td>{meeting.type === "online" ? "Online" : "In-College"}</td>
                      <td>
                        {meeting.type === "online" ? (
                          <a href={meeting.link} target="_blank" rel="noopener noreferrer">Join</a>
                        ) : (
                          meeting.location
                        )}
                      </td>
                      <td>
                        <button className="delete-button" onClick={() => handleDelete(meeting.id)}>Delete</button>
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

export default Meeting;
