import React, { useEffect, useState } from 'react';
import { fetchAllBookings, updateBookingStatus } from '../services/api';
import AdminLayout from '../components/AdminLayout';
import styles from './AdminDashboard.module.css';

const BookingManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const response = await fetchAllBookings();
      setBookings(response.data);
    } catch (err) {
      setError('Failed to load bookings.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateBookingStatus(id, status);
      alert(`Booking ${status} successfully.`);
      loadBookings();
    } catch (err) {
      alert('Failed to update status.');
    }
  };

  const filteredBookings = filter === 'all' 
    ? bookings 
    : bookings.filter(b => b.status === filter);

  if (loading) return <div className="loading-container">Loading Bookings...</div>;
  if (error) return <div className="error-container error-text">{error}</div>;

  return (
    <AdminLayout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Booking Management</h1>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <span>Filter Status:</span>
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            style={{ marginBottom: 0, width: 'auto' }}
          >
            <option value="all">All</option>
            <option value="requested">Requested</option>
            <option value="confirmed">Confirmed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.adminTable}>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Package</th>
              <th>Travel Date</th>
              <th>Total Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.map(booking => (
              <tr key={booking._id}>
                <td>
                  <strong>{booking.name}</strong><br/>
                  <small style={{ color: '#7f8c8d' }}>{booking.email}</small>
                </td>
                <td>{booking.packageName}</td>
                <td>{new Date(booking.travelDate).toLocaleDateString()}</td>
                <td>₹{booking.totalPrice}</td>
                <td>
                  <span className={`${styles.statusBadge} ${styles[`status-${booking.status}`]}`}>
                    {booking.status}
                  </span>
                </td>
                <td>
                  {booking.status === 'requested' ? (
                    <div style={{ display: 'flex', gap: '5px' }}>
                      <button 
                        onClick={() => handleStatusUpdate(booking._id, 'confirmed')} 
                        className="btn-primary" 
                        style={{ padding: '5px 10px', fontSize: '0.8rem', background: '#27ae60' }}
                      >
                        Confirm
                      </button>
                      <button 
                        onClick={() => handleStatusUpdate(booking._id, 'cancelled')} 
                        className="btn-accent" 
                        style={{ padding: '5px 10px', fontSize: '0.8rem' }}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <span style={{ color: '#95a5a6', fontSize: '0.9rem' }}>Processed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredBookings.length === 0 && (
          <div style={{ textAlign: 'center', padding: '20px', color: '#7f8c8d' }}>
            No bookings found for this filter.
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default BookingManagement;
