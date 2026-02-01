import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchPackages } from '../services/api';
import styles from './Home.module.css'; // Reusing package list styles

const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getPackages = async () => {
      try {
        const response = await fetchPackages();
        setPackages(response.data);
      } catch (err) {
        setError('Failed to fetch travel packages.');
      } finally {
        setLoading(false);
      }
    };
    getPackages();
  }, []);

  if (loading) return <div className="loading-container">Loading packages...</div>;
  if (error) return <div className="error-container error-text">{error}</div>;

  return (
    <div className="container">
      <div style={{ padding: '40px 0' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '10px' }}>All Travel Packages</h1>
        <p style={{ textAlign: 'center', color: '#7f8c8d', marginBottom: '40px' }}>
          Browse through our extensive collection of world-class travel destinations.
        </p>
        
        <div className={styles.packageList}>
          {packages.map((pkg) => (
            <div key={pkg._id} className={styles.packageCard}>
              <img src={pkg.image} alt={pkg.title} className={styles.packageImage} />
              <div className={styles.packageInfo}>
                <h3>{pkg.title}</h3>
                <p>{pkg.description?.substring(0, 100)}...</p>
                <p className={styles.packagePrice}>₹{pkg.price}</p>
                <Link to={`/package/${pkg._id}`} className="btn-primary" style={{ textAlign: 'center', marginTop: 'auto' }}>
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Packages;
