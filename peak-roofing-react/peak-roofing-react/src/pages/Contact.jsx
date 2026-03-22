import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  })
  const [formMessage, setFormMessage] = useState({ text: '', type: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.name || !formData.phone || !formData.service) {
      setFormMessage({ text: 'Please fill in all required fields.', type: 'error' })
      return
    }

    // Save to localStorage
    const leads = JSON.parse(localStorage.getItem('peakRoofingLeads') || '[]')
    leads.push({
      ...formData,
      timestamp: new Date().toISOString()
    })
    localStorage.setItem('peakRoofingLeads', JSON.stringify(leads))

    setFormMessage({ text: 'Thank you! We\'ll contact you shortly with a free quote.', type: 'success' })
    setFormData({ name: '', phone: '', email: '', service: '', message: '' })

    setTimeout(() => {
      setFormMessage({ text: '', type: '' })
    }, 5000)
  }

  return (
    <div>
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <p className="section-label">Get In Touch</p>
          <h1 className="page-title">Let's Talk About Your <span className="highlight">Roof</span></h1>
          <p className="page-subtitle">Free inspections. No obligation. We're here to answer your questions.</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Info */}
            <div className="contact-info">
              <h2>Quick Contact</h2>
              <div className="contact-method">
                <h3>📞 Call Us</h3>
                <a href="tel:2145550199" className="contact-link">(214) 555-0199</a>
                <p>Available 24/7 for emergencies</p>
              </div>
              <div className="contact-method">
                <h3>📧 Email</h3>
                <a href="mailto:info@peakroofingco.com" className="contact-link">info@peakroofingco.com</a>
                <p>We respond within 2 hours</p>
              </div>
              <div className="contact-method">
                <h3>📍 Location</h3>
                <p>Dallas, Texas</p>
                <p>Serving all of DFW</p>
              </div>
              <div className="contact-method">
                <h3>⏰ Hours</h3>
                <p>Monday - Friday: 7am - 6pm</p>
                <p>Saturday: 8am - 4pm</p>
                <p>Sunday: Emergency calls only</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <h2>Request a Free Quote</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="John Smith"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="(214) 555-0000"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="service">Service Needed *</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service...</option>
                    <option value="roof-replacement">Roof Replacement</option>
                    <option value="roof-repair">Roof Repair</option>
                    <option value="storm-damage">Storm Damage</option>
                    <option value="gutters">Gutters</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Tell us more (optional)</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Describe your roofing issue..."
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary">GET MY FREE QUOTE</button>
                <p className="form-note">We'll respond within 2 hours during business hours.</p>
              </form>
              {formMessage.text && (
                <div className={`form-message ${formMessage.type}`}>
                  {formMessage.text}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Why Contact Section */}
      <section className="why-contact">
        <div className="container">
          <h2 className="section-title">Why Contact <span className="highlight">Peak Roofing?</span></h2>
          <div className="why-grid">
            <div className="why-item">
              <h3>Fast Response</h3>
              <p>We respond to inquiries within 2 hours during business hours and 24/7 for emergencies.</p>
            </div>
            <div className="why-item">
              <h3>Free Inspection</h3>
              <p>No hidden costs. We'll assess your roof and give you an honest recommendation.</p>
            </div>
            <div className="why-item">
              <h3>No Obligation</h3>
              <p>Get a quote with zero pressure. We're here to help, not to push sales.</p>
            </div>
            <div className="why-item">
              <h3>Local Experts</h3>
              <p>15 years serving Dallas. We understand Texas weather and local building codes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="contact-cta">
        <div className="container">
          <h2 className="section-title">Have Questions? <span className="highlight">We're Here to Help</span></h2>
          <p className="section-description">Call us anytime or fill out the form above. We'll get back to you quickly with a free quote.</p>
          <div className="contact-buttons">
            <a href="tel:2145550199" className="btn btn-primary">☎ Call Now (214) 555-0199</a>
            <Link to="/services" className="btn btn-secondary">View Our Services</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
