import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home2.css'; //  Create this CSS file next

const Home2 = () => {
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

      <div style={{ marginTop: '2rem' }}>
        <button onClick={() => navigate('/')}>← Back to Home</button>
      </div>
    </div>
  );
};

export default Home2;
