import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home2.css'; //  Create this CSS file next

const TeacherEvents= () => {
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
    


      
    </div>
  );
};

export default TeacherEvents;
