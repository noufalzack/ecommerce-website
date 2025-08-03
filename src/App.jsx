import { Routes, Route, Navigate, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Products from './pages/Products';
import { isLoggedIn } from './auth';

function App() {
  return (
    <>
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '15px 30px',
        backgroundColor: '#2c3e50',
        color: 'white',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <h2 style={{ margin: 0 }}>🛒 MyStore</h2>

        <div style={{ display: 'flex', gap: '20px' }}>
          <CustomNavLink to="/" label="Home" />
          <CustomNavLink to="/login" label="Login" />
          <CustomNavLink to="/products" label="Products" />
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/products"
          element={isLoggedIn() ? <Products /> : <Navigate to="/login" />}
        />
      </Routes>
    </>
  );
}


function CustomNavLink({ to, label }) {
  return (
    <NavLink
      to={to}
      style={({ isActive }) => ({
        textDecoration: 'none',
        color: isActive ? '#ffcc00' : 'white',
        fontWeight: isActive ? 'bold' : 'normal',
        fontSize: '1.1rem',
        transition: '0.3s',
      })}
    >
      {label}
    </NavLink>
  );
}

export default App;
