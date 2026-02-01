import React, { useState } from 'react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container">
      <div style={{ padding: '60px 0', maxWidth: '600px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '10px' }}>Contact Us</h1>
        <p style={{ textAlign: 'center', color: '#7f8c8d', marginBottom: '40px' }}>
          Have questions? We're here to help you plan your perfect trip.
        </p>

        {submitted ? (
          <div style={{ background: '#d4edda', color: '#155724', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
            <h3>Message Sent!</h3>
            <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ background: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <label>Name</label>
            <input type="text" placeholder="Your Name" required />
            
            <label>Email</label>
            <input type="email" placeholder="Your Email" required />
            
            <label>Subject</label>
            <input type="text" placeholder="Subject" required />
            
            <label>Message</label>
            <textarea placeholder="How can we help you?" style={{ minHeight: '120px', width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd', marginBottom: '20px' }} required></textarea>
            
            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '15px' }}>
              Send Message
            </button>
          </form>
        )}

        <div style={{ marginTop: '50px', textAlign: 'center' }}>
          <h3>Reach Us Directly</h3>
          <p style={{ margin: '10px 0' }}>📍 123 Travel Lane, Adventure City</p>
          <p style={{ margin: '10px 0' }}>📞 +1 (555) 123-4567</p>
          <p style={{ margin: '10px 0' }}>✉️ support@travelbook.com</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
