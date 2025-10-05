import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Register.css'; // Assuming you saved the CSS in a file called Register.css

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);  // Track loading state
  const [error, setError] = useState('');  // To store any error message
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);  // Set loading to true when submitting

    try {
      const response = await axios.post('http://localhost:3000/register', {
        name,
        email,
        password
      });
      alert(response.data.message);
      navigate('/login');  // Redirect to login page after successful registration
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. Please try again.');  // Display error message
    } finally {
      setLoading(false);  // Set loading to false once the request is complete
    }
  };

  return (
    <div className="register-container">
      <div className="form-container">
        <h2>Register</h2>
        {error && <p className="error">{error}</p>}  {/* Display error message if exists */}
        <form onSubmit={handleSubmit}>
          <div>
            <input 
              type="text" 
              placeholder="Name" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required
            />
          </div>
          <div>
            <input 
              type="email" 
              placeholder="Email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required
            />
          </div>
          <div>
            <input 
              type="password" 
              placeholder="Password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p>
          Already have an account? <a href="/login">Login here</a>
        </p>
      </div>
    </div>
  );
};

export default Register;
