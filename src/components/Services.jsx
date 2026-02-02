import React from 'react';

const Services = () => {
  const services = [
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M16 4L28 10V22L16 28L4 22V10L16 4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
          <path d="M16 16L28 10M16 16V28M16 16L4 10" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        </svg>
      ),
      title: "Strategic Consulting",
      description: "Data-driven strategies tailored to your unique market position. We analyze, plan, and execute growth initiatives that deliver measurable results.",
      features: ["Market Analysis", "Growth Strategy", "Competitive Intelligence"]
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="2"/>
          <path d="M16 8V16L22 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      title: "Process Automation",
      description: "Streamline operations and eliminate bottlenecks with intelligent automation systems that scale with your business.",
      features: ["Workflow Design", "System Integration", "Performance Tracking"]
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M6 26L16 4L26 26H6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
          <path d="M16 14V20M16 22V24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      title: "Brand Development",
      description: "Build a compelling brand identity that resonates with your audience and stands out in a crowded marketplace.",
      features: ["Brand Strategy", "Visual Identity", "Market Positioning"]
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M4 16C4 9.37258 9.37258 4 16 4C22.6274 4 28 9.37258 28 16C28 22.6274 22.6274 28 16 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M4 16C4 22.6274 9.37258 28 16 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4"/>
          <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: "Digital Marketing",
      description: "Attract, engage, and convert your ideal customers with precision-targeted campaigns across all digital channels.",
      features: ["SEO & SEM", "Content Strategy", "Analytics & Optimization"]
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <rect x="6" y="6" width="20" height="20" rx="2" stroke="currentColor" strokeWidth="2"/>
          <path d="M12 6V26M20 6V26M6 12H26M6 20H26" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: "Product Development",
      description: "Transform ideas into market-ready products with our end-to-end development process, from concept to launch.",
      features: ["MVP Development", "User Testing", "Launch Strategy"]
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M16 4V28M4 16H28M8 8L24 24M24 8L8 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: "Sales Optimization",
      description: "Build a high-performing sales machine with proven frameworks, training, and tools that convert leads into loyal customers.",
      features: ["Sales Training", "CRM Setup", "Pipeline Management"]
    }
  ];

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">What We Offer</span>
          <h2 className="section-title">Comprehensive Solutions for Modern Businesses</h2>
          <p className="section-subtitle">
            Every service is designed to integrate seamlessly, creating a 
            cohesive ecosystem that drives sustainable growth.
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8L6.5 11.5L13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;