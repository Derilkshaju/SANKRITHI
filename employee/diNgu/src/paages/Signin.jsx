import React, { useState } from 'react';
import './Signin.css';
import { useNavigate } from 'react-router-dom';

const Signin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    role: 'Student',
    username: '',
    gmail: '',
    phone: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('User Signed In:', formData);

    alert(`${formData.role} signed in successfully!`);

    // Redirect based on role
    if (formData.role === 'Admin') {
      navigate('/admin/dashboard');
    } else if (formData.role === 'Teacher') {
      navigate('/teacher/events');
    } else {
      navigate('/events'); // Student or default
    }
  };

  return (
    <div className="signin-container">
      <h2>Sign In</h2>
      <form onSubmit={handleSubmit} className="signin-form">
        <label>
          Role:
          <select name="role" value={formData.role} onChange={handleChange} required>
            <option value="Student">Student</option>
            <option value="Teacher">Teacher</option>
            <option value="Admin">Admin</option>
          </select>
        </label>
        <label>
          Username:
          <input type="text" name="username" value={formData.username} onChange={handleChange} required />
        </label>
        <label>
          Gmail:
          <input type="email" name="gmail" value={formData.gmail} onChange={handleChange} required />
        </label>
        <label>
          Phone Number:
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
        </label>
        <label>
          Password:
          <input type="password" name="password" value={formData.password} onChange={handleChange} required />
        </label>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Signin;
