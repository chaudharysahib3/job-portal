import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">

      <div className="logo">
        <span className="logo-icon">💼</span>
        <h2>SCN Jobs</h2>
      </div>

      <nav className={menuOpen ? "nav-menu active" : "nav-menu"}>

        <Link to="/" onClick={() => setMenuOpen(false)}>
          Home
        </Link>

        <Link to="/job-posting" onClick={() => setMenuOpen(false)}>
          Job Posting
        </Link>

        <Link to="/recruiter" onClick={() => setMenuOpen(false)}>
          Recruiter
        </Link>

        <Link
          to="/login"
          className="mobile-btn"
          onClick={() => setMenuOpen(false)}
        >
          Login
        </Link>

        <Link
          to="/register"
          className="mobile-btn register"
          onClick={() => setMenuOpen(false)}
        >
          Register
        </Link>

      </nav>

      <div className="desktop-btns">

        <Link to="/login">
          <button className="login-btn">
            Login
          </button>
        </Link>

        <Link to="/register">
          <button className="register-btn">
            Register
          </button>
        </Link>

      </div>

      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

    </header>
  );
};

export default Navbar;