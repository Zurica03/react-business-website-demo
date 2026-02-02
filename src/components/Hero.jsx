import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot"></span>
          Trusted by 500+ Companies
        </div>
        
        <h1 className="hero-title">
          Transform Your
          <span className="hero-title-accent"> Business</span>
          <br />
          Into a Growth Engine
        </h1>
        
        <p className="hero-subtitle">
          We partner with ambitious startups and local businesses to create 
          scalable systems that drive predictable revenue and sustainable growth.
        </p>
        
        <div className="hero-cta">
          <button className="btn btn-primary">
            Start Your Transformation
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="btn btn-secondary">
            Watch Demo
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M6.5 5.5L14.5 10L6.5 14.5V5.5Z" fill="currentColor"/>
            </svg>
          </button>
        </div>
        
        <div className="hero-stats">
          <div className="stat">
            <div className="stat-number">300%</div>
            <div className="stat-label">Avg. Revenue Growth</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Expert Support</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <div className="stat-number">98%</div>
            <div className="stat-label">Client Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;