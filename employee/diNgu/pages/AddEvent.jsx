import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const AddEvent = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const type = new URLSearchParams(location.search).get('type');

  const [form, setForm] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    category: type || '', // prefill from query
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        alert('Event added successfully!');
        setForm({ title: '', description: '', date: '', location: '', category: type || '' });

        // Navigate based on category
        if (type === 'cultural') navigate('/events/cultural');
        else if (type === 'technical') navigate('/events/technical');
        else if (type === 'workshop') navigate('/events/workshops');
        else navigate('/events');
      } else {
        alert('Failed to add event.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: '2rem' }}>
      <h2>Add {type ? `${type.charAt(0).toUpperCase() + type.slice(1)}` : ''} Event</h2>

      <input
        type="text"
        placeholder="Title"
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
        required
        style={{ display: 'block', marginBottom: '1rem', width: '300px' }}
      />

      <textarea
        placeholder="Description"
        value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })}
        required
        style={{ display: 'block', marginBottom: '1rem', width: '300px' }}
      />

      <input
        type="date"
        value={form.date}
        onChange={e => setForm({ ...form, date: e.target.value })}
        required
        style={{ display: 'block', marginBottom: '1rem', width: '300px' }}
      />

      <input
        type="text"
        placeholder="Location"
        value={form.location}
        onChange={e => setForm({ ...form, location: e.target.value })}
        required
        style={{ display: 'block', marginBottom: '1rem', width: '300px' }}
      />

      <button type="submit">Add Event</button>
    </form>
  );
};

export default AddEvent;
