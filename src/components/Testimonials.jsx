import React, { useState } from 'react';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const testimonials = [
    {
      quote: "Working with this team completely transformed our business. We went from struggling to scale to confidently managing 10x our previous capacity. The ROI was visible within the first quarter.",
      author: "Sarah Chen",
      role: "CEO",
      company: "TechFlow Solutions",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
    },
    {
      quote: "The strategic insights and execution capabilities are unmatched. They didn't just consult—they became an extension of our team and genuinely cared about our success.",
      author: "Marcus Rodriguez",
      role: "Founder",
      company: "GrowthLab",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus"
    },
    {
      quote: "From brand development to sales optimization, every touchpoint exceeded our expectations. Our customer acquisition cost dropped by 40% while conversion rates doubled.",
      author: "Emily Watson",
      role: "Marketing Director",
      company: "Innovate Co",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily"
    },
    {
      quote: "The automation systems they implemented saved us countless hours and eliminated human error. We're now operating at a level we never thought possible with our team size.",
      author: "David Park",
      role: "Operations Manager",
      company: "Streamline Inc",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=David"
    }
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Client Success</span>
          <h2 className="section-title">Trusted by Industry Leaders</h2>
        </div>
        
        <div className="testimonial-slider">
          <button 
            className="slider-btn slider-btn-prev" 
            onClick={prevTestimonial}
            aria-label="Previous testimonial"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          
          <div className="testimonial-content">
            <div className="quote-mark">"</div>
            <blockquote className="testimonial-quote">
              {testimonials[activeIndex].quote}
            </blockquote>
            
            <div className="testimonial-author">
              <img 
                src={testimonials[activeIndex].image} 
                alt={testimonials[activeIndex].author}
                className="author-image"
              />
              <div className="author-info">
                <div className="author-name">{testimonials[activeIndex].author}</div>
                <div className="author-role">
                  {testimonials[activeIndex].role} at {testimonials[activeIndex].company}
                </div>
              </div>
            </div>
            
            <div className="testimonial-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === activeIndex ? 'active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
          
          <button 
            className="slider-btn slider-btn-next" 
            onClick={nextTestimonial}
            aria-label="Next testimonial"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        
        <div className="trust-badges">
          <div className="trust-badge">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor"/>
            </svg>
            <span>Award Winning</span>
          </div>
          <div className="trust-badge">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2"/>
              <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Certified Partners</span>
          </div>
          <div className="trust-badge">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
            <span>Enterprise Grade</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;