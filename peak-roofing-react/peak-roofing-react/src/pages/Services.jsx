import { Link } from 'react-router-dom'

export default function Services() {
  return (
    <div>
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <p className="section-label">What We Offer</p>
          <h1 className="page-title">Our <span className="highlight">Services</span></h1>
          <p className="page-subtitle">From complete replacements to emergency repairs, we handle every roofing need with precision and care.</p>
        </div>
      </section>

      {/* Roof Replacement */}
      <section className="service-detail">
        <div className="container">
          <div className="service-detail-grid">
            <div className="service-detail-content">
              <h2>Roof Replacement</h2>
              <p>A leaking roof can cause thousands in water damage. When it's time for a new roof, you need a contractor you can trust. Peak Roofing specializes in complete tear-offs and installations using premium materials backed by industry-leading warranties.</p>
              <h3>What's Included:</h3>
              <ul className="service-list">
                <li>Complete tear-off and disposal</li>
                <li>Premium architectural shingles</li>
                <li>Proper ventilation installation</li>
                <li>Flashing and underlayment</li>
                <li>Cleanup and debris removal</li>
                <li>10-year workmanship warranty</li>
              </ul>
              <Link to="/contact" className="btn btn-primary">Get a Replacement Quote</Link>
            </div>
            <div className="service-detail-image">
              <div className="image-placeholder">🏠</div>
            </div>
          </div>
        </div>
      </section>

      {/* Roof Repair */}
      <section className="service-detail alt">
        <div className="container">
          <div className="service-detail-grid">
            <div className="service-detail-image">
              <div className="image-placeholder">🔧</div>
            </div>
            <div className="service-detail-content">
              <h2>Roof Repair</h2>
              <p>A small leak today can become a major structural problem tomorrow. Our repair specialists diagnose issues quickly and fix them right the first time — no upselling, no unnecessary work.</p>
              <h3>We Fix:</h3>
              <ul className="service-list">
                <li>Leak detection and waterproofing</li>
                <li>Missing, cracked, or curling shingles</li>
                <li>Flashing repair and replacement</li>
                <li>Chimney and skylight sealing</li>
                <li>Emergency same-day service available</li>
                <li>Transparent pricing before work begins</li>
              </ul>
              <Link to="/contact" className="btn btn-primary">Schedule a Repair</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Storm Damage */}
      <section className="service-detail">
        <div className="container">
          <div className="service-detail-grid">
            <div className="service-detail-content">
              <h2>Storm Damage</h2>
              <p>Texas storms are brutal. When hail or wind damages your roof, you need an expert who knows how to work with insurance companies to get you the maximum payout you deserve.</p>
              <h3>Our Process:</h3>
              <ul className="service-list">
                <li>Free storm damage inspection</li>
                <li>Detailed damage documentation for insurance</li>
                <li>Direct insurance company coordination</li>
                <li>Supplement negotiation expertise</li>
                <li>Emergency tarping to prevent further damage</li>
                <li>Work with all major insurance carriers</li>
              </ul>
              <Link to="/contact" className="btn btn-primary">File a Storm Claim</Link>
            </div>
            <div className="service-detail-image">
              <div className="image-placeholder">⛈</div>
            </div>
          </div>
        </div>
      </section>

      {/* Gutters */}
      <section className="service-detail alt">
        <div className="container">
          <div className="service-detail-grid">
            <div className="service-detail-image">
              <div className="image-placeholder">💧</div>
            </div>
            <div className="service-detail-content">
              <h2>Gutters</h2>
              <p>Gutters are your home's first line of defense against water damage. We install, repair, and clean seamless aluminum gutters that keep water flowing away from your foundation.</p>
              <h3>Gutter Services:</h3>
              <ul className="service-list">
                <li>Seamless aluminum gutter installation</li>
                <li>5-inch and 6-inch gutter options</li>
                <li>Gutter guard installation</li>
                <li>Downspout extensions and drainage</li>
                <li>Gutter cleaning and maintenance</li>
                <li>Color-matched to your home's exterior</li>
              </ul>
              <Link to="/contact" className="btn btn-primary">Get a Gutter Quote</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="service-highlights">
        <div className="container">
          <div className="highlights-grid">
            <div className="highlight-item">
              <h3>Licensed & Insured</h3>
              <p>Texas Contractor #TX-2024-8841. Fully bonded and insured for your protection.</p>
            </div>
            <div className="highlight-item">
              <h3>Fast Response</h3>
              <p>Emergency calls answered 24/7. Most repairs scheduled within 24 hours.</p>
            </div>
            <div className="highlight-item">
              <h3>5-Star Rated</h3>
              <p>Over 200 verified 5-star reviews on Google, Yelp, and the BBB.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="contact-cta">
        <div className="container">
          <h2 className="section-title">Ready to Get <span className="highlight">Started?</span></h2>
          <p className="section-description">Free inspections. No obligation. Same-day quotes available.</p>
          <div className="contact-buttons">
            <Link to="/contact" className="btn btn-primary">Request a Free Quote</Link>
            <a href="tel:2145550199" className="btn btn-secondary">Call Now (214) 555-0199</a>
          </div>
        </div>
      </section>
    </div>
  )
}
