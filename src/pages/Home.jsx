import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{
      padding: 0,
      margin: 0,
      fontFamily: 'Arial, sans-serif',
    }}>
      <div style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1606813909227-1d55d78c2d6c)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '90vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        textShadow: '1px 1px 4px black'
      }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>Welcome to MyStore</h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '30px' }}>
          Discover amazing products at unbeatable prices.
        </p>
        <Link to="/login">
          <button style={{
            padding: '15px 30px',
            fontSize: '1.1rem',
            backgroundColor: '#ff6f61',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
          }}>
            Get Started
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;
