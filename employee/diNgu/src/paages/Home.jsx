import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="overlay">
        <h1>Adi Shankara Connect</h1>
        <p>Your one-stop hub for all college events</p>
        <button onClick={() => navigate('/signin')}>Go to Events</button>
      </div>

      {/* 💡 Description section below the overlay */}
      <div className="description">
        <br></br><br></br>
        
        <h2>Why Adi Shankara Connect?</h2>
        <br></br>
        
        <p>
          Discover, participate, and enjoy college life like never before.
          From cultural nights and technical fests to learning workshops — everything is just one click away.
        </p>
      </div>
    </div>
  );
};

export default Home;
