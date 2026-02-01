import React, { useState, useEffect } from 'react';
import { fetchPackages, createPackage, deletePackage } from '../services/api';
import AdminLayout from '../components/AdminLayout';
import styles from './AdminDashboard.module.css';

const PackageManagement = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    image: '',
    highlights: ''
  });

  useEffect(() => {
    loadPackages();
  }, []);

  const loadPackages = async () => {
    try {
      const response = await fetchPackages();
      setPackages(response.data);
    } catch (err) {
      setError('Failed to load packages.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        highlights: formData.highlights.split(',').map(h => h.trim())
      };
      await createPackage(payload);
      alert('Package added successfully!');
      setShowForm(false);
      setFormData({ title: '', description: '', price: '', image: '', highlights: '' });
      loadPackages();
    } catch (err) {
      alert('Failed to add package.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this package?')) {
      try {
        await deletePackage(id);
        loadPackages();
      } catch (err) {
        alert('Failed to delete package.');
      }
    }
  };

  if (loading) return <div className="loading-container">Loading Packages...</div>;
  if (error) return <div className="error-container error-text">{error}</div>;

  return (
    <AdminLayout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Package Management</h1>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add New Package'}
        </button>
      </div>

      {showForm && (
        <div className={styles.tableContainer} style={{ marginBottom: '30px' }}>
          <h3>Add New Travel Package</h3>
          <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
            <label>Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} required />
            
            <label>Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} style={{ width: '100%', padding: '10px', marginBottom: '15px', borderRadius: '4px', border: '1px solid #ddd' }} required></textarea>
            
            <label>Price (₹)</label>
            <input type="number" name="price" value={formData.price} onChange={handleChange} required />
            
            <label>Image URL</label>
            <input type="text" name="image" value={formData.image} onChange={handleChange} required />
            
            <label>Highlights (Comma separated)</label>
            <input type="text" name="highlights" value={formData.highlights} onChange={handleChange} placeholder="e.g. Beach visit, City tour, Breakfast" />
            
            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px' }}>Save Package</button>
          </form>
        </div>
      )}

      <div className={styles.tableContainer}>
        <table className={styles.adminTable}>
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {packages.map(pkg => (
              <tr key={pkg._id}>
                <td><img src={pkg.image} alt={pkg.title} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} /></td>
                <td>{pkg.title}</td>
                <td>₹{pkg.price}</td>
                <td>
                  <button onClick={() => handleDelete(pkg._id)} className="btn-accent" style={{ padding: '5px 10px', fontSize: '0.8rem' }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default PackageManagement;
