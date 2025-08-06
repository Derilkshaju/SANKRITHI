// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import CulturalEvents from './paages/CulturalEvents';
import TechnicalEvents from './paages/TechnicalEvents';
import WorkshopEvents from './paages/WorkshopEvents';
import Navbar from './components/Navbar'
import Home from './paages/Home';
import Home2 from './paages/Home2';
import Login from './paages/Login';
import Signin from './paages/Signin';
import AdminDashboard from './paages/AdminDashboard';
import TeacherEvents from './paages/TeacherEvents';
import StudentEvents from './paages/StudentEvents';
import AddEvent from '../pages/AddEvent';

function App() {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
       <Route path="/signin" element={<Signin />} />
       <Route path="/admin/dashboard" element={<AdminDashboard />} />
       <Route path="/teacher/events" element={<TeacherEvents />} />
        <Route path="/events" element={<StudentEvents />} />
     {/* <Route path="/events" element={<Home2 />} />*/}

      <Route path="/events/cultural" element={<CulturalEvents />} />
      <Route path="/events/technical" element={<TechnicalEvents />} />
      <Route path="/events/workshops" element={<WorkshopEvents />} />
      <Route path="/add-event" element={<AddEvent />} />
      
      
  


    </Routes>
    </>
  );
}

export default App;
