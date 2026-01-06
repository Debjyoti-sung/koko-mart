import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar({ user, cartCount, logout }) {
  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="logo">
          🥥 KokoMart
        </Link>
        
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart" className="cart-link">
            Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>
          {user ? (
            <>
              <Link to="/profile">Profile</Link>
              <button onClick={logout} className="btn-logout">Logout</button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
