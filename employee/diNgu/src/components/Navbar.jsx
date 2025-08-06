import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{ backgroundColor: '#222', padding: '1rem', display: 'flex', justifyContent: 'space-between', color: 'white' }}>
      <h2 style={{ margin: 0 }}>SaNkriThi</h2>
      <div>
        <Link to="/" style={{ color: 'white', marginRight: '1rem' }}>Home</Link>
        <Link to="/events" style={{ color: 'white', marginRight: '1rem' }}>Events</Link>
       <Link to="/login" style={{ color: 'white' }}>Login</Link>
      {/* <Link to="/login">
        <button>Login</button>
      </Link>*/}
      </div>
    </nav>
  );
};

export default Navbar;
