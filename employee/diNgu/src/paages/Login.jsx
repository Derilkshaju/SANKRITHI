import React, { useState } from 'react';
import './Login.css';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  // Dummy users data
  const users = [
    { username: 'admin123', password: 'adminpass', role: 'Admin' },
    { username: 'teacher456', password: 'teacherpass', role: 'Teacher' },
    { username: 'student789', password: 'studentpass', role: 'Student' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const foundUser = users.find(
      user => user.username === formData.username && user.password === formData.password
    );

    if (foundUser) {
      alert(`${foundUser.role} login successful!`);

      // Navigate to page based on role
      if (foundUser.role === 'Admin') {
        navigate('/admin/dashboard');
      } else if (foundUser.role === 'Teacher') {
        navigate('/teacher/events');
      } else if (foundUser.role === 'Student') {
        navigate('/student/events');
      }
    } else {
      alert('Invalid username or password');
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <label>
          Username:
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Password:
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
