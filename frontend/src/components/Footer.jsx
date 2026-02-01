import React from 'react';

const Footer = () => {
  return (
    <footer style={{ background: '#2c3e50', color: 'white', padding: '40px 0', marginTop: 'auto' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px' }}>
          <div>
            <h3 style={{ marginBottom: '20px' }}>TravelBook</h3>
            <p style={{ opacity: 0.7 }}>Making your travel dreams come true since 2020. Explore the world with confidence.</p>
          </div>
          <div>
            <h4 style={{ marginBottom: '20px' }}>Quick Links</h4>
            <ul style={{ opacity: 0.7 }}>
              <li style={{ marginBottom: '10px' }}>Packages</li>
              <li style={{ marginBottom: '10px' }}>About Us</li>
              <li style={{ marginBottom: '10px' }}>Contact Us</li>
              <li style={{ marginBottom: '10px' }}>Terms & Conditions</li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '20px' }}>Contact</h4>
            <p style={{ opacity: 0.7, marginBottom: '10px' }}>📍 123 Travel Lane, Adventure City</p>
            <p style={{ opacity: 0.7, marginBottom: '10px' }}>📞 +1 (555) 123-4567</p>
            <p style={{ opacity: 0.7 }}>✉️ info@travelbook.com</p>
          </div>
          <div>
            <h4 style={{ marginBottom: '20px' }}>Follow Us</h4>
            <div style={{ display: 'flex', gap: '15px', fontSize: '1.5rem' }}>
              <span>🐦</span>
              <span>📘</span>
              <span>📸</span>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '40px', paddingTop: '20px', textAlign: 'center', opacity: 0.5, fontSize: '0.9rem' }}>
          &copy; {new Date().getFullYear()} TravelBook. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
