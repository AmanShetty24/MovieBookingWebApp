import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const MovieBooking = () => {
  const [movie, setMovie] = useState({ rows: 0, cols: 0, title: '', image_url: '' });
  const [seatMatrix, setSeatMatrix] = useState([]);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate(); // Initialize navigate hook

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const [movieResponse, seatResponse] = await Promise.all([
          fetch(`http://localhost:3000/movies/${id}`),
          fetch(`http://localhost:3000/movies/${id}/seats`)
        ]);

        const movieData = await movieResponse.json();
        const seatData = await seatResponse.json();

        setMovie(movieData);

        // Create matrix with 1-based indexing
        const matrix = Array(movieData.rows + 1).fill().map(() =>
          Array(movieData.cols + 1).fill().map(() => ({
            booked: false,
            crow: null,
            ccol: null,
          }))
        );

        seatData.seats.forEach(seat => {
          if (seat.row && seat.col) {
            matrix[seat.row][seat.col] = {
              ...seat,
              booked: Boolean(seat.booked)
            };
          }
        });

        setSeatMatrix(matrix);
      } catch (err) {
        console.error('Failed to load movie data:', err);
        alert('Failed to load movie data. Please try again later.');
      }
    };

    fetchMovieDetails();
  }, [id]);

  const handleBooking = async () => {
    if (!selectedSeat) {
      alert('Please select a seat!');
      return;
    }

    try {
      const response = await fetch(`http://localhost:3000/movies/${id}/book`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nrow: selectedSeat.crow,
          ncol: selectedSeat.ccol,
        }),
        credentials: 'include',
      });

      const data = await response.json();
      
      if (!response.ok) throw new Error(data.error || 'Booking failed');

      alert('Booking successful!');
      
      const bookingId = data.booking_id; // Assuming bookingId is returned in the response
      console.log(bookingId);
      // Navigate to the payment page and pass selected seat, movieId, and bookingId
      navigate('/payments', { state: { seat: selectedSeat, movieId: id, bookingId } });

    } catch (err) {
      alert(err.message || 'Booking failed. Please try again.');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <div style={styles.movieInfo}>
          <img
            src={movie.image_url || '/api/placeholder/300/450'}
            alt={movie.title}
            style={styles.movieImage}
          />
          <div style={styles.movieDetails}>
            <h1 style={styles.title}>{movie.title}</h1>
            <div style={styles.infoGrid}>
              <div style={styles.infoItem}>
                <span style={styles.infoLabel}>Screen</span>
                <span style={styles.infoValue}>{movie.rows} × {movie.cols}</span>
              </div>
            </div>
          </div>
        </div>

        <div style={styles.bookingSection}>
          <div style={styles.screen}>
            <div style={styles.screenShape}></div>
            <p style={styles.screenText}>SCREEN</p>
          </div>

          <div style={styles.seatsContainer}>
            {seatMatrix.slice(1).map((row, rowIndex) => (
              <div key={`row-${rowIndex + 1}`} style={styles.row}>
                {row.slice(1).map((seat, colIndex) => (
                  <button
                    key={`seat-${rowIndex + 1}-${colIndex + 1}`}
                    style={{
                      ...styles.seat,
                      ...(seat.booked ? styles.seatBooked : {}),
                      ...(selectedSeat?.crow === (rowIndex + 1) &&
                         selectedSeat?.ccol === (colIndex + 1) ? styles.seatSelected : {}),
                    }}
                    disabled={seat.booked}
                    onClick={() => setSelectedSeat({
                      crow: rowIndex + 1,
                      ccol: colIndex + 1
                    })}
                  >
                    {`${rowIndex + 1}-${colIndex + 1}`}
                  </button>
                ))}
              </div>
            ))}
          </div>

          <div style={styles.legend}>
            <div style={styles.legendItem}>
              <div style={{...styles.legendSeat, ...styles.seatAvailable}}></div>
              <span>Available</span>
            </div>
            <div style={styles.legendItem}>
              <div style={{...styles.legendSeat, ...styles.seatBooked}}></div>
              <span>Booked</span>
            </div>
            <div style={styles.legendItem}>
              <div style={{...styles.legendSeat, ...styles.seatSelected}}></div>
              <span>Selected</span>
            </div>
          </div>

          <button
            style={{
              ...styles.bookButton,
              ...(selectedSeat ? {} : styles.bookButtonDisabled),
            }}
            onClick={handleBooking}
            disabled={!selectedSeat}
          >
            Book Selected Seat
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
    fontFamily: 'system-ui, sans-serif',
  },
  content: {
    backgroundColor: '#ffffff',
    borderRadius: '20px',
    padding: '30px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
  },
  movieInfo: {
    display: 'flex',
    gap: '30px',
    marginBottom: '40px',
  },
  movieImage: {
    width: '200px',
    height: '300px',
    objectFit: 'cover',
    borderRadius: '15px',
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)',
  },
  movieDetails: {
    flex: 1,
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: '20px',
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '20px',
  },
  infoItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  },
  infoLabel: {
    fontSize: '0.9rem',
    color: '#666',
  },
  infoValue: {
    fontSize: '1.2rem',
    fontWeight: '500',
    color: '#1a1a1a',
  },
  bookingSection: {
    marginTop: '40px',
  },
  screen: {
    marginBottom: '40px',
    textAlign: 'center',
  },
  screenShape: {
    height: '10px',
    background: 'linear-gradient(to right, transparent, #666, transparent)',
    margin: '0 auto 10px',
    maxWidth: '600px',
    borderRadius: '5px',
  },
  screenText: {
    color: '#666',
    fontSize: '0.9rem',
    letterSpacing: '2px',
  },
  seatsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    alignItems: 'center',
    marginBottom: '30px',
  },
  row: {
    display: 'flex',
    gap: '10px',
  },
  seat: {
    width: '50px',
    height: '50px',
    borderRadius: '5px',
    backgroundColor: '#4CAF50',
    color: '#fff',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
  seatBooked: {
    backgroundColor: '#FF5722',
    cursor: 'not-allowed',
  },
  seatSelected: {
    backgroundColor: '#2196F3',
  },
  seatAvailable: {
    background:'#4CAF50',
  },
  legend: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '30px',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
  },
  legendSeat: {
    width: '30px',
    height: '30px',
    borderRadius: '5px',
    marginRight: '10px',
  },
  bookButton: {
    width: '100%',
    padding: '15px 0',
    backgroundColor: '#4CAF50',
    color: 'white',
    fontSize: '1.2rem',
    borderRadius: '10px',
    border: 'none',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
    marginTop: '20px',
  },
  bookButtonDisabled: {
    backgroundColor: '#9E9E9E',
    cursor: 'not-allowed',
  }
};

export default MovieBooking;
