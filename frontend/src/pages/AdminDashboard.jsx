import React, { useEffect, useState } from 'react';
import { fetchAllBookings, updateBookingStatus } from '../services/api';
import AdminLayout from '../components/AdminLayout';
import styles from './AdminDashboard.module.css';

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const response = await fetchAllBookings();
      setBookings(response.data);
    } catch (err) {
      setError('Failed to load dashboard data.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStats = () => {
    const total = bookings.length;
    const requested = bookings.filter(b => b.status === 'requested').length;
    const confirmed = bookings.filter(b => b.status === 'confirmed').length;
    const revenue = bookings.filter(b => b.status === 'confirmed').reduce((acc, b) => acc + b.totalPrice, 0);
    return { total, requested, confirmed, revenue };
  };

  const stats = getStats();

  if (loading) return <div className="loading-container">Loading Dashboard...</div>;
  if (error) return <div className="error-container error-text">{error}</div>;

  return (
    <AdminLayout>
      <h1>Admin Dashboard Overview</h1>
      
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Total Bookings</span>
          <span className={styles.statValue}>{stats.total}</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>New Requests</span>
          <span className={styles.statValue} style={{ color: '#f39c12' }}>{stats.requested}</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Confirmed</span>
          <span className={styles.statValue} style={{ color: '#27ae60' }}>{stats.confirmed}</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Total Revenue</span>
          <span className={styles.statValue}>₹{stats.revenue}</span>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <h3>Recent Activity</h3>
        <table className={styles.adminTable}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Customer</th>
              <th>Package</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.slice(0, 5).map(booking => (
              <tr key={booking._id}>
                <td>{new Date(booking.createdAt).toLocaleDateString()}</td>
                <td>{booking.name}</td>
                <td>{booking.packageName}</td>
                <td>₹{booking.totalPrice}</td>
                <td>
                  <span className={`${styles.statusBadge} ${styles[`status-${booking.status}`]}`}>
                    {booking.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
