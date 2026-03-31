import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBox, faUser, faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import "./Navbar.css";

function Navbar() {
  return (
    <div className="bg-shadow-md main-boxing" style={{ height: "100%" }}>
      <h2 className="top-daster">Dashboard</h2>
      <nav>
        <div className="nav-boxing bg-shadow-md">
          <p className="prop">
            <Link to="/adminproducts">
              <FontAwesomeIcon icon={faBox} className="me-2" />Products
            </Link>
          </p>
          <p className="prop">
            <Link to="/profile">
              <FontAwesomeIcon icon={faUser} className="me-2" />Profile
            </Link>
          </p>
          <p className="prop" style={{ marginTop: 'auto' }}>
            <Link to="/">
              <FontAwesomeIcon icon={faArrowLeft} className="me-2" />Back
            </Link>
          </p>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;

