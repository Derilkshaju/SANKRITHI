import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home2.css';

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="home2-container">
      <h1>Explore Our Events</h1>
      <div className="event-grid">
        <div className="event-card" onClick={() => navigate('/events/cultural')}>
          🎭 Cultural Events
        </div>
        <div className="event-card" onClick={() => navigate('/events/technical')}>
          💻 Technical Events
        </div>
        <div className="event-card" onClick={() => navigate('/events/workshops')}>
          📚 Workshops & Learning
        </div>
      </div>

      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button onClick={() => navigate('/add-event?type=cultural')}>Add Cultural Event</button>
        <button onClick={() => navigate('/add-event?type=technical')}>Add Technical Event</button>
        <button onClick={() => navigate('/add-event?type=workshop')}>Add Workshop</button>
      </div>
    </div>
  );
};

export default AdminDashboard;
