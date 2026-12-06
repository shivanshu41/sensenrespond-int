import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="hero-section">
      <div className="content-wrapper">
        <div className="hero-badge">
          <span>🚀 Version 2.0 Microservice Suite Released</span>
        </div>

        <h1 className="hero-title">
          Scale Your Platform with <br />
          <span className="text-gradient">Modular Microservice Architecture</span>
        </h1>

        <p className="hero-subtitle">
          ArchSense provides robust user authentication, page management, real-time socket communication, 
          and dependency injection out-of-the-box for production-grade applications.
        </p>

        <div className="hero-cta-group">
          <a href="#get-started" className="btn btn-primary" style={{ padding: '0.85rem 2rem', fontSize: '1.05rem' }}>
            Get Started Now &rarr;
          </a>
          <a href="#features" className="btn btn-secondary" style={{ padding: '0.85rem 2rem', fontSize: '1.05rem' }}>
            Explore Services
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <h3>99.99%</h3>
            <p>Target Availability</p>
          </div>
          <div className="stat-item">
            <h3>&lt; 15ms</h3>
            <p>API Latency</p>
          </div>
          <div className="stat-item">
            <h3>100%</h3>
            <p>Dockerized & Cloud Ready</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
