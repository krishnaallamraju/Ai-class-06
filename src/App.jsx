import React from 'react';
import './index.css';

function App() {
  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <a href="#" className="logo">Clarity<span>.</span></a>
          <nav className="nav-links">
            <a href="#features">Features</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#pricing">Pricing</a>
          </nav>
          <div className="header-cta">
            <a href="#" className="btn btn-primary btn-sm">Get Started</a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <span className="badge">New Features Available</span>
            <h1 className="heading">Build the Future with Clarity</h1>
            <p className="subheading">Experience a seamless workflow designed for modern teams. Minimal, powerful, and intuitive.</p>
            
            <div className="cta-group">
              <a href="#" className="btn btn-primary">Get Started</a>
              <a href="#features" className="btn btn-secondary">Learn More</a>
            </div>
          </div>

          <div className="hero-image-wrapper">
            <img src="/img.png.png" alt="Modern Tech Workspace" className="hero-image" />
          </div>

          <div className="trust-indicator">
            <p>Trusted by innovative teams worldwide</p>
            <div className="stats-row">
              <div className="stat-item"><strong>99.9%</strong> Uptime</div>
              <div className="divider"></div>
              <div className="stat-item"><strong>10k+</strong> Users</div>
              <div className="divider"></div>
              <div className="stat-item"><strong>24/7</strong> Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="section-container">
          <h2 className="section-title">Everything you need to scale</h2>
          <p className="section-subtitle">Powerful features that help your team work smarter, not harder.</p>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Lightning Fast</h3>
              <p>Optimized for speed. Experience near-instant load times and fluid interactions that keep you in the flow.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Bank-Grade Security</h3>
              <p>Your data is encrypted at rest and in transit. We follow industry best practices to ensure absolute safety.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Real-Time Analytics</h3>
              <p>Make data-driven decisions with live dashboards and comprehensive reports tailored to your metrics.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤝</div>
              <h3>Seamless Collaboration</h3>
              <p>Work together in real-time. Share workspaces, leave comments, and track progress effortlessly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials-section">
        <div className="section-container">
          <h2 className="section-title">Loved by pioneers</h2>
          
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="quote">"Clarity has completely transformed how our engineering team operates. The minimal interface hides an incredibly powerful set of tools."</p>
              <div className="author">
                <div className="author-avatar">S</div>
                <div>
                  <h4>Sarah Jenkins</h4>
                  <span>CTO at TechFlow</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="quote">"The transition was seamless. We saved countless hours in the first month alone. It's simply the best platform we've used."</p>
              <div className="author">
                <div className="author-avatar">M</div>
                <div>
                  <h4>Marcus Chen</h4>
                  <span>Product Lead at Innovate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2>Ready to transform your workflow?</h2>
          <p>Join thousands of forward-thinking teams today.</p>
          <a href="#" className="btn btn-primary">Start your free trial</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <a href="#" className="logo">Clarity<span>.</span></a>
            <p>Building the future of digital workspaces.</p>
          </div>
          <div className="footer-links">
            <div className="link-group">
              <h4>Product</h4>
              <a href="#">Features</a>
              <a href="#">Pricing</a>
              <a href="#">Security</a>
            </div>
            <div className="link-group">
              <h4>Company</h4>
              <a href="#">About Us</a>
              <a href="#">Careers</a>
              <a href="#">Contact</a>
            </div>
            <div className="link-group">
              <h4>Legal</h4>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Clarity Inc. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
