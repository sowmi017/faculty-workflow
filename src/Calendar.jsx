import React, { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction"; 
import "./home.css";

const Calendar = () => {
  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Meeting ",
      start: "2025-01-18T10:00:00",
      end: "2025-01-18T12:00:00",
    },
    {
      id: 2,
      title: "conference",
      start: "2025-01-19T13:00:00",
      end: "2025-01-19T14:00:00",
    },
  ]);

  const handleDateClick = (info) => {
    const title = prompt("Enter event title:");
    if (title) {
      setEvents([
        ...events,
        {
          id: events.length + 1,
          title,
          start: info.dateStr,
          allDay: info.allDay,
        },
      ]);
    }
  };

  const handleEventClick = (info) => {
    if (window.confirm(`Delete the event "${info.event.title}"?`)) {
      setEvents(events.filter((event) => event.id !== parseInt(info.event.id)));
    }
  };

  return (
    <div className="home">
      {/* Sidebar */}
      <aside className="sidebar">
        <ul className="menu">
          <li>
            <a className="menu-link" href="/">Dashboard</a>
          </li>
          <li>
            <a className="menu-link" href="/attendance">Attendance</a>
          </li>
          <li>
            <a className="menu-link" href="/apply-leave">Apply Leave</a>
          </li>
          <li>
            <a className="menu-link" href="/calendar">Calendar</a>
          </li>
           <li><a className="menu-link" to="/message">Message</a>
            </li>
        
          <li>
            <a className="menu-link" href="/meeting">Meeting</a>
          </li>
        </ul>
        <button className="logout-button">Logout</button>
      </aside>

      {/* Main Content */}
      <div className="content">
        <header className="header">
          <h1>Calendar</h1>
        </header>
        <main className="main">
          <div className="calendar-container">
            <FullCalendar
              plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              headerToolbar={{
                start: "prev,next today",
                center: "title",
                end: "dayGridMonth,timeGridWeek,timeGridDay",
              }}
              events={events}
              dateClick={handleDateClick}
              eventClick={handleEventClick}
              editable={true}
              selectable={true}
            />
          </div>
        </main>
        <footer className="footer">
          <p>College ID: COL12345 | Phone: +123-456-7890</p>
        </footer>
      </div>
    </div>
  );
};

export default Calendar;
