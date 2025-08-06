// src/pages/CulturalEvents.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EventCard from '../components/EventCard';

const CulturalEvents = () => {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate(); 

  useEffect(() => {
    fetch('http://localhost:5000/api/events')
      .then(res => res.json())
      .then(data => setEvents(data.filter(e => e.category === 'cultural')));
  }, []);
  

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Cultural Events</h2>
      {events.length === 0 ? <p>No cultural events right now.</p> : (
        events.map(event => <EventCard key={event._id} event={event} />)
      )}

      <div style={{ marginTop: '2rem' }}>
        <button onClick={() => navigate('/add-event?type=cultural')}>
          ➕ Add Cultural Event
        </button>
      </div>
    </div>
  );
};

export default CulturalEvents;
