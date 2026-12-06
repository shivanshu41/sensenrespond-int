import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="content-wrapper">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand-logo">
              <div className="brand-icon">A</div>
              <span>ArchSense</span>
            </Link>
            <p>
              Architectural sense and response microservices platform powered by Node.js, React, and Kubernetes.
            </p>
          </div>

          <div className="footer-column">
            <h4>Services</h4>
            <ul className="footer-links">
              <li><a href="#features">Auth Microservice</a></li>
              <li><a href="#features">Page Service</a></li>
              <li><a href="#features">API Gateway</a></li>
              <li><a href="#features">Socket Server</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Resources</h4>
            <ul className="footer-links">
              <li><a href="#docs">API Postman Docs</a></li>
              <li><a href="#architecture">Architecture Notes</a></li>
              <li><a href="#docker">Docker Deployment</a></li>
              <li><a href="#status">System Status</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <ul className="footer-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>&copy; {new Date().getFullYear()} ArchSense Platform. All rights reserved.</div>
          <div>Author: Shivanshu</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
