import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchPackages } from '../services/api';
import styles from './Home.module.css';

const Home = () => {
  const [featuredPackages, setFeaturedPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getPackages = async () => {
      try {
        const response = await fetchPackages();
        // Just take top 3 as featured
        setFeaturedPackages(response.data.slice(0, 3));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getPackages();
  }, []);

  return (
    <div>
      <section className={styles.hero}>
        <h1>Your Dream Vacation Awaits</h1>
        <p>Explore the world's most beautiful destinations with our curated travel packages tailored just for you.</p>
        <Link to="/packages" className="btn-primary" style={{ padding: '15px 30px', fontSize: '1.2rem' }}>
          Explore Packages
        </Link>
      </section>

      <div className="container">
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Why Choose TravelBook?</h2>
          <div className={styles.features}>
            <div className={styles.featureCard}>
              <span className={styles.featureIcon}>🌍</span>
              <h3>Global Destinations</h3>
              <p>We offer handpicked packages to over 50+ countries worldwide.</p>
            </div>
            <div className={styles.featureCard}>
              <span className={styles.featureIcon}>🛡️</span>
              <h3>Safe & Secure</h3>
              <p>Your safety is our priority with verified guides and 24/7 support.</p>
            </div>
            <div className={styles.featureCard}>
              <span className={styles.featureIcon}>💰</span>
              <h3>Best Prices</h3>
              <p>Enjoy luxury travel at unbeatable prices with our exclusive deals.</p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
            <h2 style={{ margin: 0 }}>Featured Packages</h2>
            <Link to="/packages" style={{ color: 'var(--secondary-color)', fontWeight: 'bold' }}>View All →</Link>
          </div>
          
          {loading ? (
            <div className="loading-container">Loading featured deals...</div>
          ) : (
            <div className={styles.packageList}>
              {featuredPackages.map((pkg) => (
                <div key={pkg._id} className={styles.packageCard}>
                  <img src={pkg.image} alt={pkg.title} className={styles.packageImage} />
                  <div className={styles.packageInfo}>
                    <h3>{pkg.title}</h3>
                    <p>{pkg.description?.substring(0, 80)}...</p>
                    <p className={styles.packagePrice}>₹{pkg.price}</p>
                    <Link to={`/package/${pkg._id}`} className="btn-primary" style={{ textAlign: 'center', marginTop: 'auto' }}>
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <section style={{ background: 'var(--primary-color)', color: 'white', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h2>Ready to Start Your Journey?</h2>
          <p style={{ margin: '20px 0', opacity: 0.8 }}>Join thousands of happy travelers who found their perfect getaway with us.</p>
          <Link to="/packages" className="btn-accent" style={{ padding: '12px 30px' }}>Book Now</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
