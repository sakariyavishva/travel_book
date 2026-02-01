import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { fetchPackageById, createBooking, updateBooking } from '../services/api';

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation(); // Used when editing an existing booking
  const editMode = !!state?.booking;

  const [pkg, setPkg] = useState(null);
  const [formData, setFormData] = useState({
    name: state?.booking?.name || '',
    email: state?.booking?.email || '',
    travelDate: state?.booking?.travelDate?.split('T')[0] || '',
    persons: state?.booking?.persons || 1,
    services: state?.booking?.services || {
      hotel: false,
      cab: false,
      guide: false
    }
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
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

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        services: { ...prev.services, [name]: checked }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (!pkg) {
        throw new Error('Package data is not loaded yet.');
      }
      // Create a clean payload
      const bookingData = {
        packageId: id,
        packageName: pkg.title,
        name: formData.name,
        email: formData.email,
        travelDate: formData.travelDate,
        persons: Number(formData.persons),
        totalPrice: pkg.price * Number(formData.persons),
        services: formData.services,
        status: 'requested'
      };

      if (editMode && state?.booking?._id) {
        await updateBooking(state.booking._id, bookingData);
        alert('Booking updated successfully!');
      } else {
        await createBooking(bookingData);
        alert('Booking requested successfully!');
      }
      navigate('/my-bookings');
    } catch (err) {
      console.error('Booking Error:', err.response?.data || err.message);
      setError(err.response?.data?.message || 'Failed to submit booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="loading-container">Loading booking form...</div>;
  if (error || !pkg) return <div className="error-container error-text">{error || 'Package data not available.'}</div>;

  return (
    <div className="container" style={{ maxWidth: '600px' }}>
      <h1>{editMode ? 'Edit' : 'Book'} {pkg?.title}</h1>
      <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
        <label>Full Name</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        
        <label>Email Address</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        
        <label>Travel Date</label>
        <input type="date" name="travelDate" value={formData.travelDate} onChange={handleChange} required />
        
        <label>Number of Persons</label>
        <input type="number" name="persons" value={formData.persons} onChange={handleChange} min="1" required />
        
        <div style={{ margin: '20px 0' }}>
          <h3>Additional Services:</h3>
          <label style={{ display: 'block', margin: '10px 0' }}>
            <input type="checkbox" name="hotel" checked={formData.services.hotel} onChange={handleChange} style={{ width: 'auto', marginRight: '10px' }} />
            Hotel Stay
          </label>
          <label style={{ display: 'block', margin: '10px 0' }}>
            <input type="checkbox" name="cab" checked={formData.services.cab} onChange={handleChange} style={{ width: 'auto', marginRight: '10px' }} />
            Local Cab
          </label>
          <label style={{ display: 'block', margin: '10px 0' }}>
            <input type="checkbox" name="guide" checked={formData.services.guide} onChange={handleChange} style={{ width: 'auto', marginRight: '10px' }} />
            Travel Guide
          </label>
        </div>

        {error && <p className="error-text">{error}</p>}
        
        <button type="submit" className="btn-primary" disabled={submitting} style={{ width: '100%', padding: '15px' }}>
          {submitting ? 'Processing...' : (editMode ? 'Update Booking' : 'Confirm Booking Request')}
        </button>
      </form>
    </div>
  );
};

export default BookingPage;
