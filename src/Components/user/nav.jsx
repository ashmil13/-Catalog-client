import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faUserPlus, faSignInAlt, faBox, faUser } from '@fortawesome/free-solid-svg-icons';
import './nav.css';

const Navbar = () => {
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);

  const handleNavCollapse = () => setIsNavCollapsed(!isNavCollapsed);

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid nav-container">
        <a className="navbar-brand nav-logo" href="/">
          <img src="/hands.png" alt="Logo" className="logo-img" />
          <span className="logo-text">Your Brand</span>
        </a>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          onClick={handleNavCollapse} 
          aria-expanded={!isNavCollapsed} 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${!isNavCollapsed ? 'show' : ''}`} id="navbarNavDropdown">
          <div className="nav-menu ms-auto">
            {localStorage.getItem('token') && (
              <a href="/dashboard" className="nav-item">
                <FontAwesomeIcon icon={faHome} className="nav-icon" />
                <span>Dashboard</span>
              </a>
            )}

            <a href="#products" className="nav-item">
              <FontAwesomeIcon icon={faBox} className="nav-icon" />
              <span>Products</span>
            </a>

            <div className="nav-actions">
              {!localStorage.getItem('token') ? (
                <>
                  <a href="/login" className="nav-brand-icon">
                    <FontAwesomeIcon icon={faSignInAlt} className="brand-icon" />
                    <span className="icon-text">Login</span>
                  </a>
                  <a href="/signup" className="nav-brand-icon">
                    <FontAwesomeIcon icon={faUser} className="brand-icon" />
                    <span className="icon-text">Signup</span>
                  </a>
                </>
              ) : (
                <button 
                  onClick={() => {
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    window.location.href = '/login';
                  }}
                  className="nav-brand-icon"
                  style={{ background: 'none', border: 'none', padding: 0 }}
                >
                  <FontAwesomeIcon icon={faSignInAlt} className="brand-icon" />
                  <span className="icon-text">Logout</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;