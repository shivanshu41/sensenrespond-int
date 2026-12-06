import React, { useState } from 'react';

export const CTA: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section id="get-started" className="cta-section">
      <div className="content-wrapper">
        <div className="cta-box">
          <h2>Ready to Build Modern Scalable Applications?</h2>
          <p>
            Start integrating with ArchSense services today. Get instant API keys and setup guidance in minutes.
          </p>

          {submitted ? (
            <div style={{ color: '#10b981', fontWeight: 600, fontSize: '1.2rem', marginBottom: '1.5rem' }}>
              ✓ Thank you! Check your email for developer access credentials.
            </div>
          ) : (
            <form className="cta-form" onSubmit={handleSubmit}>
              <input
                type="email"
                className="cta-input"
                placeholder="Enter your work email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary">
                Get Early Access
              </button>
            </form>
          )}

          <ul className="cta-features-list">
            <li>
              <span className="check-icon">✓</span> Free 14-day trial
            </li>
            <li>
              <span className="check-icon">✓</span> No credit card required
            </li>
            <li>
              <span className="check-icon">✓</span> Complete Docker integration
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default CTA;
