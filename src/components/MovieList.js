import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const MoviesList = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch('http://localhost:3000/movies', {
          credentials: 'include',
        });
        const data = await response.json();
        setMovies(data);
      } catch (err) {
        setError('Failed to fetch movies. Please login.');
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  if (loading) return (
    <div style={styles.loadingContainer}>
      <div style={styles.loadingSpinner}></div>
      <p style={styles.loadingText}>Loading movies...</p>
    </div>
  );

  if (error) return (
    <div style={styles.errorContainer}>
      <p style={styles.errorText}>{error}</p>
    </div>
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Featured Movies</h1>
      <div style={styles.grid}>
        {movies.map((movie) => (
          <Link
            to={`/book/${movie.id}`}
            key={movie.id}
            style={styles.cardLink}
          >
            <div style={styles.card}>
              <div style={styles.imageWrapper}>
                <img
                  src={movie.image_url || '/api/placeholder/300/450'}
                  alt={movie.title}
                  style={styles.image}
                />
                <div style={styles.overlay}>
                  <button style={styles.bookButton}>Book Now</button>
                </div>
              </div>
              <div style={styles.content}>
                <h3 style={styles.movieTitle}>{movie.title}</h3>
                <div style={styles.popularityWrapper}>
                  <div style={{
                    ...styles.popularityBar,
                    width: `${Math.min(movie.popularity, 100)}%`
                  }}></div>
                  <span style={styles.popularityText}>
                    Popularity: {movie.popularity}%
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: '40px',
    textTransform: 'uppercase',
    letterSpacing: '2px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '30px',
    padding: '20px',
  },
  cardLink: {
    textDecoration: 'none',
    color: 'inherit',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '15px',
    overflow: 'hidden',
    boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer',
    ':hover': {
      transform: 'translateY(-10px)',
      boxShadow: '0 15px 30px rgba(0, 0, 0, 0.2)',
    },
  },
  imageWrapper: {
    position: 'relative',
    overflow: 'hidden',
    paddingTop: '150%', // 3:2 aspect ratio
  },
  image: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s ease',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    padding: '20px',
    opacity: 0,
    transition: 'opacity 0.3s ease',
  },
  bookButton: {
    padding: '12px 24px',
    backgroundColor: '#ff4d4d',
    color: 'white',
    border: 'none',
    borderRadius: '25px',
    fontSize: '1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    transform: 'translateY(20px)',
    transition: 'transform 0.3s ease, background-color 0.3s ease',
  },
  content: {
    padding: '20px',
  },
  movieTitle: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    marginBottom: '10px',
    color: '#1a1a1a',
  },
  popularityWrapper: {
    position: 'relative',
    height: '4px',
    backgroundColor: '#f0f0f0',
    borderRadius: '2px',
    marginTop: '15px',
  },
  popularityBar: {
    position: 'absolute',
    height: '100%',
    backgroundColor: '#ff4d4d',
    borderRadius: '2px',
    transition: 'width 0.3s ease',
  },
  popularityText: {
    position: 'absolute',
    top: '-20px',
    right: '0',
    fontSize: '0.9rem',
    color: '#666',
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '50vh',
  },
  loadingSpinner: {
    width: '40px',
    height: '40px',
    border: '4px solid #f3f3f3',
    borderTop: '4px solid #ff4d4d',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    marginTop: '20px',
    fontSize: '1.2rem',
    color: '#666',
  },
  errorContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '50vh',
  },
  errorText: {
    color: '#ff4d4d',
    fontSize: '1.2rem',
    textAlign: 'center',
  },
};

export default MoviesList;