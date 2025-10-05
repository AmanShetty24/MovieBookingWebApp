import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Payment.css';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Retrieve the bookingId from the state passed via the router
  const { bookingId } = location.state || {};

  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Check if bookingId is missing and display an error message if true
    if (!bookingId) {
      setMessage('Error: Booking ID is missing.');
    }
    // Reset message when amount changes or bookingId is set
    setMessage('');
  }, [bookingId, amount]);

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    if (!bookingId) {
      setMessage('Error: Booking ID is missing.');
      setLoading(false);
      return;
    }

    if (isNaN(amount) || parseFloat(amount) <= 0) {
      setMessage('Error: Invalid amount.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          booking_id: bookingId, // booking_id will match the id from the bookings table
          amount: parseFloat(amount),
        }),
        credentials: 'include',
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(`Payment successful! Status: ${data.status}`);
        setTimeout(() => {
          navigate('/movies');
        }, 3000);
      } else {
        setMessage(data.error || 'Payment failed. Please try again.');
      }
    } catch (error) {
      setMessage('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payment-container">
      <div className="form-container">
        <h2>Make a Payment</h2>
        {bookingId && (
          <div>
            <p>Booking ID: {bookingId}</p>
          </div>
        )}
        <form onSubmit={handlePayment}>
          <div>
            <label>Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              min="1"
              placeholder="Enter amount"
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? 'Processing...' : 'Pay Now'}
          </button>
        </form>
        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
};

export default Payment;
