import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EventCard from '../components/EventCard';

const TechnicalEvents = () => {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/api/events')
      .then(res => res.json())
      .then(data => setEvents(data.filter(e => e.category === 'technical')));
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Technical Events</h2>
      {events.length === 0 ? (
        <p>No technical events right now.</p>
      ) : (
        events.map(event => <EventCard key={event._id} event={event} />)
      )}
      <div style={{ marginTop: '2rem' }}>
        <button onClick={() => navigate('/add-event?type=technical')}>
          ➕ Add Technical Event
        </button>
      </div>
    </div>
  );
};

export default TechnicalEvents;
