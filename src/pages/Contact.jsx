import React from 'react';

export default function Contact() {
  return (
    <main>
      <section className="hero" style={{ minHeight: '50vh', padding: '12rem 0 2rem' }}>
        <div className="container text-center" style={{ textAlign: 'center' }}>
          <h1 className="animate-on-scroll visible">Contact <span>Us</span></h1>
          <p className="animate-on-scroll visible" style={{ fontSize: '1.25rem', maxWidth: '700px', margin: '1rem auto', color: 'var(--text-secondary)' }}>
            Have questions or want to see a live demo? Get in touch with our team today.
          </p>
        </div>
      </section>

      <section className="container animate-on-scroll visible" style={{ padding: '2rem 2rem 8rem' }}>
        <div className="contact-form">
          <form action="#" method="POST">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" name="name" required placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" required placeholder="john@company.com" />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input type="tel" id="phone" name="phone" placeholder="(555) 123-4567" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" required placeholder="How can we help?"></textarea>
            </div>
            <button type="submit" className="cta-button" style={{ width: '100%', border: 'none', cursor: 'pointer', fontSize: '1.1rem' }}>Send Message</button>
          </form>
        </div>
      </section>
    </main>
  );
}
