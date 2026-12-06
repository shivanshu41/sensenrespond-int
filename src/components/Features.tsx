import React from 'react';

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const featuresList: FeatureItem[] = [
  {
    id: 'auth-service',
    title: 'Authentication & Security',
    description: 'JWT authorization, OTP email verification, rate limiting, Recaptcha support, and automated password reset workflows.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    )
  },
  {
    id: 'page-management',
    title: 'Page & Post Engine',
    description: 'High-performance microservice for managing pages, post creation, nested user comments, reactions, and likes.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    )
  },
  {
    id: 'dependency-injection',
    title: 'Dependency Injection',
    description: 'Clean architectural separation using closure-based operation injection for max maintainability and testability.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    )
  },
  {
    id: 'realtime-events',
    title: 'Real-Time Socket Events',
    description: 'Integrated Socket.io client and server gateways for instant event-driven communication and live activity feeds.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    )
  },
  {
    id: 'gateway-protection',
    title: 'API Gateway & Protection',
    description: 'Configured request rate limiting (100 req/15 min) and request validation schemas to shield microservices from abuse.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    )
  },
  {
    id: 'docker-k8s',
    title: 'Container & K8s Ready',
    description: 'Complete docker-compose setup and DigitalOcean Kubernetes scripts for seamless build, tag, and deployment cycles.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="8" rx="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    )
  }
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="features-section">
      <div className="content-wrapper">
        <div className="section-header">
          <div className="section-tag">Core Features</div>
          <h2 className="section-title">Everything You Need for Enterprise-Grade Services</h2>
          <p className="section-desc">
            Built from the ground up to solve complex microservice isolation, authorization, and real-time data flow.
          </p>
        </div>

        <div className="features-grid">
          {featuresList.map((item) => (
            <div className="feature-card" key={item.id}>
              <div className="feature-icon-wrapper">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
