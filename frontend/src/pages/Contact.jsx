import React, { useState } from 'react';
import './Contacts.css';

const FORM_STATUS = {
  IDLE: 'idle',
  SUBMITTING: 'submitting',
  SUCCESS: 'success',
  ERROR: 'error',
};

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(FORM_STATUS.IDLE);

  const handleChange = ({ target: { name, value } }) => {
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(FORM_STATUS.SUBMITTING);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log('Submitted form data:', formData);

      setStatus(FORM_STATUS.SUCCESS);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Submission error:', error);
      setStatus(FORM_STATUS.ERROR);
    }
  };

  return (
    <div className="contact-page-wrapper py-5" style={{ marginTop: '5.5rem' }}>
      <div className="container">
        {/* === Header Section === */}
        <div className="text-center mb-5">
          <h2 className="fw-bold text-primary">📞 Contact Us</h2>
          <div className="underline mb-3 mx-auto"></div>
          <p className="text-muted">
            We’d love to hear from you. Use the form or contact details below to reach out!
          </p>
        </div>

        <div className="row g-5">
          {/* === Contact Info Section === */}
          <div className="col-md-6">
            <div className="card contact-card h-100">
              <div className="card-body">
                <h5 className="text-primary fw-semibold mb-3">
                  <i className="bi bi-headset me-2"></i>Customer Support
                </h5>
                <p className="mb-2">
                  <i className="bi bi-telephone text-success me-2"></i>
                  <a href="tel:+254700000000" className="text-decoration-none text-dark">
                    +254 700 000 000
                  </a>
                </p>
                <p>
                  <i className="bi bi-envelope text-danger me-2"></i>
                  <a href="mailto:info@simbaltd.com" className="text-decoration-none text-dark">
                    info@simbaltd.com
                  </a>
                </p>

                <hr />

                <h5 className="text-primary fw-semibold mb-3">
                  <i className="bi bi-geo-alt-fill me-2"></i>Office Location
                </h5>
                <address>
                  Simba Limited Headquarters<br />
                  123 Commerce Street<br />
                  Nairobi, Kenya
                </address>

                <div className="mt-3">
                  <iframe
                    title="Office Location Map"
                    src="https://maps.google.com/maps?q=123%20Commerce%20Street,%20Nairobi,%20Kenya&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="200"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>

          {/* === Contact Form Section === */}
          <div className="col-md-6">
            <div className="card contact-card h-100">
              <div className="card-body">
                <h5 className="text-primary fw-semibold mb-4">
                  <i className="bi bi-envelope-paper-fill me-2"></i>Send Us a Message
                </h5>

                {status === FORM_STATUS.SUCCESS && (
                  <div className="alert alert-success">✅ Message sent successfully!</div>
                )}
                {status === FORM_STATUS.ERROR && (
                  <div className="alert alert-danger">❌ Something went wrong. Please try again.</div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">Full Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className="form-control"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-control"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      className="form-control"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={status === FORM_STATUS.SUBMITTING}
                  >
                    {status === FORM_STATUS.SUBMITTING ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Sending...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-send-fill me-2"></i>Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* === Business Hours Section === */}
        <div className="card contact-card mt-5">
          <div className="card-body">
            <h5 className="text-primary fw-semibold mb-3">
              <i className="bi bi-clock-fill me-2"></i>Business Hours
            </h5>
            <ul className="list-unstyled text-dark mb-0">
              <li>🗓 Monday – Friday: 8:00 AM – 6:00 PM</li>
              <li>🗓 Saturday: 9:00 AM – 3:00 PM</li>
              <li>🛑 Sunday: <span className="text-danger">Closed</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
