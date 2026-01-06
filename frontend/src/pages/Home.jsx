import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <div className="container">
          <h1>Welcome to KokoMart 🥥</h1>
          <p>Your one-stop shop for fresh groceries delivered to your doorstep</p>
          <Link to="/products" className="btn-primary">
            Shop Now
          </Link>
        </div>
      </div>

      <div className="container features">
        <h2>Why Choose KokoMart?</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <div className="icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Get your groceries delivered within 2 hours</p>
          </div>
          <div className="feature-card">
            <div className="icon">🥬</div>
            <h3>Fresh Products</h3>
            <p>100% fresh fruits, vegetables, and groceries</p>
          </div>
          <div className="feature-card">
            <div className="icon">💰</div>
            <h3>Best Prices</h3>
            <p>Competitive prices with regular discounts</p>
          </div>
          <div className="feature-card">
            <div className="icon">✅</div>
            <h3>Quality Assured</h3>
            <p>All products checked for quality before delivery</p>
          </div>
        </div>
      </div>

      <div className="categories-section">
        <div className="container">
          <h2>Shop by Category</h2>
          <div className="category-grid">
            <Link to="/products?category=Groceries" className="category-item">
              <div className="category-icon">🛒</div>
              <span>Groceries</span>
            </Link>
            <Link to="/products?category=Vegetables" className="category-item">
              <div className="category-icon">🥕</div>
              <span>Vegetables</span>
            </Link>
            <Link to="/products?category=Fruits" className="category-item">
              <div className="category-icon">🍎</div>
              <span>Fruits</span>
            </Link>
            <Link to="/products?category=Dairy" className="category-item">
              <div className="category-icon">🥛</div>
              <span>Dairy</span>
            </Link>
            <Link to="/products?category=Snacks" className="category-item">
              <div className="category-icon">🍿</div>
              <span>Snacks</span>
            </Link>
            <Link to="/products?category=Beverages" className="category-item">
              <div className="category-icon">🥤</div>
              <span>Beverages</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
