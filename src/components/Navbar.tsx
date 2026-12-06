import React from 'react';
import { Link } from 'react-router-dom';

export const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="content-wrapper navbar-inner">
        <Link to="/" className="brand-logo">
          <div className="brand-icon">A</div>
          <span>ArchSense</span>
        </Link>
        <ul className="nav-links">
          <li>
            <Link to="/" className="nav-link active">Home</Link>
          </li>
          <li>
            <a href="#features" className="nav-link">Features</a>
          </li>
          <li>
            <a href="#architecture" className="nav-link">Architecture</a>
          </li>
          <li>
            <a href="#docs" className="nav-link">API Docs</a>
          </li>
        </ul>
        <div className="nav-actions">
          <a href="#login" className="btn btn-ghost">Sign In</a>
          <a href="#get-started" className="btn btn-primary">Get Started</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
