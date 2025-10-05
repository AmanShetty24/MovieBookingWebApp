import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import MoviesList from './components/MovieList';
import MovieBooking from './components/MovieBooking';
import Payment from './components/Payment';

function App() {
  return (
    <Router>
      <Routes>
        {/* Route for login page */}
        <Route path="/login" element={<Login />} />
        
        {/* Route for register page */}
        <Route path="/register" element={<Register />} />
        
        {/* Route for movies list page */}
        <Route path="/movies" element={<MoviesList />} />
        
        {/* Route for movie booking page */}
        <Route path="/book/:id" element={<MovieBooking />} />

        {/* Route for payment page*/}
        <Route path="/payments" element={<Payment />} /> {/* Updated path to '/payments' */}

        {/* Default route, redirecting to login page */}
        <Route path="/" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
