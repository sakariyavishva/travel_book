import React from 'react';

const About = () => {
  return (
    <div className="container">
      <div style={{ padding: '60px 0', maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>About TravelBook</h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '20px' }}>
          Founded in 2020, TravelBook has been committed to making global travel accessible and enjoyable for everyone. We believe that traveling is more than just visiting places; it's about creating memories that last a lifetime.
        </p>
        <p style={{ fontSize: '1.1rem', marginBottom: '20px' }}>
          Our team of travel enthusiasts works tirelessly to curate the best experiences, from luxury getaways to adventurous safaris. We partner with local guides and premium service providers to ensure your safety and comfort at every step.
        </p>
        
        <div style={{ marginTop: '50px' }}>
          <h2>Our Mission</h2>
          <p style={{ fontSize: '1.1rem' }}>
            To inspire and enable people to explore the world by providing high-quality, personalized travel experiences that respect local cultures and environments.
          </p>
        </div>

        <div style={{ marginTop: '50px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          <div>
            <h3>10k+</h3>
            <p>Happy Travelers</p>
          </div>
          <div>
            <h3>50+</h3>
            <p>Destinations</p>
          </div>
          <div>
            <h3>24/7</h3>
            <p>Customer Support</p>
          </div>
          <div>
            <h3>4.9/5</h3>
            <p>User Rating</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
