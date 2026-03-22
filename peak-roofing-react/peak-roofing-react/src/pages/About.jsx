import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div>
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <p className="section-label">Our Story</p>
          <h1 className="page-title">About <span className="highlight">Peak Roofing</span></h1>
          <p className="page-subtitle">15 years of excellence, reliability, and trust in Dallas.</p>
        </div>
      </section>

      {/* Stats */}
      <section className="about-stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Roofs Replaced</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15</div>
              <div className="stat-label">Years in Business</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">4.9★</div>
              <div className="stat-label">Average Rating</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Licensed & Insured</div>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="about-story">
        <div className="container">
          <div className="story-grid">
            <div className="story-content">
              <h2>How It All Started</h2>
              <p>Peak Roofing was founded in 2009 by Marcus Johnson, a third-generation roofer from Dallas. Growing up, Marcus watched his grandfather and father build their reputation on honest work and customer care. He wanted to create a roofing company that put people first.</p>
              <p>What started as a two-person operation has grown into Dallas's most trusted roofing company. But our values haven't changed: show up on time, do the work right, and treat every customer like family.</p>
              <p>Today, Peak Roofing employs over 30 skilled professionals and serves thousands of happy customers across the Dallas-Fort Worth area. We're proud to be the #1 rated roofing contractor in Dallas.</p>
            </div>
            <div className="story-content">
              <h2>Our Mission</h2>
              <p>To provide honest, high-quality roofing services that exceed expectations and protect families for decades to come.</p>
              <h2>Our Values</h2>
              <p><strong>Integrity:</strong> We're transparent about pricing and never upsell unnecessary work.</p>
              <p><strong>Excellence:</strong> Every job is completed to the highest standards using premium materials.</p>
              <p><strong>Reliability:</strong> We show up on time, every time, and stand behind our work with industry-leading warranties.</p>
              <p><strong>Community:</strong> We're invested in Dallas and give back through local sponsorships and charitable work.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="certifications">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Certifications & <span className="highlight">Credentials</span></h2>
          </div>
          <div className="certifications-grid">
            <div className="cert-item">
              <h4>Texas Contractor License</h4>
              <p>#TX-2024-8841</p>
            </div>
            <div className="cert-item">
              <h4>Fully Bonded & Insured</h4>
              <p>$2M General Liability</p>
            </div>
            <div className="cert-item">
              <h4>GAF Master Elite</h4>
              <p>Premium Roofing Partner</p>
            </div>
            <div className="cert-item">
              <h4>BBB Accredited</h4>
              <p>A+ Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose <span className="highlight">Peak?</span></h2>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <h3>Expert Craftsmanship</h3>
              <p>Our crews are trained professionals with an average of 10+ years of roofing experience. We use only premium materials and proven installation methods.</p>
            </div>
            <div className="value-card">
              <h3>Transparent Pricing</h3>
              <p>No hidden fees. We provide detailed written estimates and explain every line item. You'll know exactly what you're paying for.</p>
            </div>
            <div className="value-card">
              <h3>Industry-Leading Warranty</h3>
              <p>10-year workmanship warranty on all jobs. Plus, we transfer manufacturer warranties to new homeowners if you sell.</p>
            </div>
            <div className="value-card">
              <h3>24/7 Emergency Service</h3>
              <p>Storm damage? Leak? We're here 24/7. Call us anytime for emergency repairs and tarping services.</p>
            </div>
            <div className="value-card">
              <h3>Insurance Expertise</h3>
              <p>We work directly with insurance companies and handle all the paperwork so you don't have to.</p>
            </div>
            <div className="value-card">
              <h3>Local & Invested</h3>
              <p>We're Dallas-based and invested in our community. We sponsor local events and support Dallas nonprofits.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="contact-cta">
        <div className="container">
          <h2 className="section-title">Ready to Experience the <span className="highlight">Peak Difference?</span></h2>
          <p className="section-description">Get a free inspection and see why thousands of Dallas homeowners trust Peak Roofing.</p>
          <div className="contact-buttons">
            <Link to="/contact" className="btn btn-primary">Request a Free Quote</Link>
            <a href="tel:2145550199" className="btn btn-secondary">Call Now (214) 555-0199</a>
          </div>
        </div>
      </section>
    </div>
  )
}
