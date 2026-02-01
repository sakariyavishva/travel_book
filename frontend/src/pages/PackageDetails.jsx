import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchPackageById } from '../services/api';

const PackageDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getPackage = async () => {
      try {
        const response = await fetchPackageById(id);
        setPkg(response.data);
      } catch (err) {
        setError('Package not found.');
      } finally {
        setLoading(false);
      }
    };
    getPackage();
  }, [id]);

  if (loading) return <div className="loading-container">Loading details...</div>;
  if (error || !pkg) return <div className="error-container error-text">{error || 'Package details not found.'}</div>;

  return (
    <div className="container">
      <div style={{ display: 'flex', gap: '40px', marginTop: '20px' }}>
        <div style={{ flex: 1 }}>
          <img src={pkg.image} alt={pkg.title} style={{ width: '100%', borderRadius: '8px' }} />
        </div>
        <div style={{ flex: 1 }}>
          <h1>{pkg.title}</h1>
          <p style={{ fontSize: '1.2rem', margin: '20px 0' }}>{pkg.description}</p>
          <h2 style={{ color: 'var(--secondary-color)' }}>Price: ₹{pkg.price} / person</h2>
          <div style={{ marginTop: '30px' }}>
            <h3>Highlights:</h3>
            <ul>
              {pkg.highlights?.map((h, i) => <li key={i}>• {h}</li>)}
            </ul>
          </div>
          <button 
            className="btn-primary" 
            style={{ marginTop: '30px', padding: '15px 30px', fontSize: '1.1rem' }}
            onClick={() => navigate(`/booking/${pkg._id}`)}
          >
            Book This Package
          </button>
        </div>
      </div>
    </div>
  );
};

export default PackageDetails;
