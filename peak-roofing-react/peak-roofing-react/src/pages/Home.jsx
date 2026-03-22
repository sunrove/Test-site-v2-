import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <p className="hero-label">Dallas, Texas — Est. 2009</p>
              <h1 className="hero-title">
                Dallas's Most<br />
                <span className="highlight">Trusted</span><br />
                Roofers
              </h1>
              <p className="hero-subtitle">
                Get a <strong>100% free roof inspection</strong> from Dallas's #1 rated roofing team. No pressure, no obligation — just honest answers about your roof.
              </p>
              <div className="hero-buttons">
                <Link to="/contact" className="btn btn-primary">
                  Get a Free Quote
                </Link>
                <a href="tel:2145550199" className="btn btn-secondary">
                  <span className="phone-icon">☎</span> Call Now
                </a>
              </div>
              <div className="hero-badges">
                <div className="badge">Licensed & Insured</div>
                <div className="badge">Free Inspections</div>
                <div className="badge">Lifetime Warranty</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="trust-bar">
        <div className="container">
          <div className="trust-grid">
            <div className="trust-item">
              <div className="trust-number">500+</div>
              <div className="trust-label">Roofs Replaced</div>
            </div>
            <div className="trust-item">
              <div className="trust-number">15 Yrs</div>
              <div className="trust-label">Experience</div>
            </div>
            <div className="trust-item">
              <div className="trust-number">5★</div>
              <div className="trust-label">Star Rating</div>
            </div>
            <div className="trust-item">
              <div className="trust-number">100%</div>
              <div className="trust-label">Licensed & Insured</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <p className="section-label">What We Do</p>
            <h2 className="section-title">Our <span className="highlight">Services</span></h2>
            <p className="section-description">From full replacements to emergency repairs, we handle every roofing need with precision and care.</p>
          </div>
          <div className="services-grid">
            <Link to="/services" className="service-card">
              <div className="service-icon">🏠</div>
              <h3>Roof Replacement</h3>
              <p>Complete tear-off and replacement with premium architectural shingles backed by our lifetime workmanship warranty.</p>
              <span className="learn-more">Learn More →</span>
            </Link>
            <Link to="/services" className="service-card">
              <div className="service-icon">🔧</div>
              <h3>Roof Repair</h3>
              <p>Fast, reliable repairs for leaks, missing shingles, flashing issues, and more. Most repairs completed same day.</p>
              <span className="learn-more">Learn More →</span>
            </Link>
            <Link to="/services" className="service-card">
              <div className="service-icon">⛈</div>
              <h3>Storm Damage</h3>
              <p>Hail and wind damage experts. We work directly with your insurance company to maximize your claim.</p>
              <span className="learn-more">Learn More →</span>
            </Link>
            <Link to="/services" className="service-card">
              <div className="service-icon">💧</div>
              <h3>Gutters</h3>
              <p>Full gutter installation, repair, and cleaning. Keep your home protected from water damage year-round.</p>
              <span className="learn-more">Learn More →</span>
            </Link>
          </div>
          <div className="section-cta">
            <Link to="/services" className="btn btn-primary">View All Services</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <div className="container">
          <div className="section-header">
            <p className="section-label">Why Peak Roofing</p>
            <h2 className="section-title">The <span className="highlight">Peak</span> Difference</h2>
          </div>
          <div className="why-points">
            <div className="why-point">
              <h3>Reliability You Can Count On</h3>
              <p>We show up on time, every time. Our crews are background-checked, trained professionals who treat your home like their own.</p>
            </div>
            <div className="why-point">
              <h3>Fast Turnaround, Zero Shortcuts</h3>
              <p>Most residential roofs completed in 1–2 days. We move fast without cutting corners — because your family's safety depends on it.</p>
            </div>
            <div className="why-point">
              <h3>Industry-Leading Warranty</h3>
              <p>Every job is backed by our 10-year workmanship warranty plus manufacturer warranties up to 50 years on materials.</p>
            </div>
          </div>
          <div className="section-cta">
            <Link to="/about" className="btn btn-primary">About Our Company</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <p className="section-label">Customer Reviews</p>
            <h2 className="section-title">What Dallas Homeowners <span className="highlight">Say</span></h2>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="testimonial-text">"Peak Roofing replaced our entire roof in just one day. The crew was professional, clean, and they explained everything. Best decision we made!"</p>
              <p className="testimonial-author">— Sarah Mitchell, Dallas</p>
            </div>
            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="testimonial-text">"After a hail storm, Peak handled everything with our insurance company. We didn't have to worry about a thing. Highly recommend!"</p>
              <p className="testimonial-author">— James Rodriguez, Plano</p>
            </div>
            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="testimonial-text">"The free inspection was thorough and honest. They didn't try to upsell us. When we were ready, they completed the work perfectly."</p>
              <p className="testimonial-author">— Emily Chen, Arlington</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="contact-cta">
        <div className="container">
          <h2 className="section-title">Ready for a Free <span className="highlight">Inspection?</span></h2>
          <p className="section-description">Don't wait for a small problem to become a big one. Our experts will assess your roof at no cost and give you an honest recommendation.</p>
          <div className="contact-buttons">
            <Link to="/contact" className="btn btn-primary">Request a Free Quote</Link>
            <a href="tel:2145550199" className="btn btn-secondary">Call Us Directly (214) 555-0199</a>
          </div>
        </div>
      </section>
    </div>
  )
}
