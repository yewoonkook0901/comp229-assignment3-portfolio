// server/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-logo">User Portfolio</div>
        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/signin">Sign In</Link>
          <Link to="/signup">Sign Up</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/education">Education</Link>
          <Link to="/education/add">Add Education</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/projects/add">Add Project</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
