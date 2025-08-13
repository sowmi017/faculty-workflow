import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./home.css";

const Message = () => {
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sentMessages, setSentMessages] = useState([]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!email || !subject || !message) {
      alert("Please fill in all fields before sending.");
      return;
    }

    const newMessage = {
      id: sentMessages.length + 1,
      email,
      subject,
      message,
      date: new Date().toLocaleString(),
    };

    // Store message in localStorage
    const updatedMessages = [...sentMessages, newMessage];
    setSentMessages(updatedMessages);
    localStorage.setItem("sentMessages", JSON.stringify(updatedMessages));

    alert("Message sent successfully!");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="home">
      {/* Sidebar */}
      <aside className="sidebar">
        <ul className="menu">
          <li><Link className="menu-link" to="/">Dashboard</Link></li>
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
        <header className="header">
          <h1>Send Message</h1>
        </header>

        <main className="main">
          <div className="message-form">
            <h2>Compose Email</h2>
            <form onSubmit={handleSend}>
              <div className="form-group">
                <label>Recipient Email:</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter recipient email"
                  required
                />
              </div>

              <div className="form-group">
                <label>Subject:</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Enter email subject"
                  required
                />
              </div>

              <div className="form-group">
                <label>Message:</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Enter message"
                  rows="5"
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-button">Send</button>
            </form>
          </div>

          {/* Sent Messages Preview */}
          {sentMessages.length > 0 && (
            <div className="sent-messages">
              <h2>Sent Messages</h2>
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Recipient</th>
                    <th>Subject</th>
                    <th>Message</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {sentMessages.map((msg) => (
                    <tr key={msg.id}>
                      <td>{msg.id}</td>
                      <td>{msg.email}</td>
                      <td>{msg.subject}</td>
                      <td>{msg.message}</td>
                      <td>{msg.date}</td>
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

export default Message;
