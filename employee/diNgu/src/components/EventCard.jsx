// src/components/EventCard.jsx
import React from 'react';

const EventCard = ({ event }) => (
  <div style={styles.card}>
    <h3>{event.title}</h3>
    <p>{event.description}</p>
    <p><strong>Date:</strong> {event.date}</p>
    <p><strong>Venue:</strong> {event.venue}</p>
  </div>
);

const styles = {
  card: {
    padding: '1rem',
    margin: '1rem 0',
    border: '1px solid #ccc',
    borderRadius: '8px',
    backgroundColor: '#fff',
  }
};

export default EventCard;
