import React, { useEffect, useState } from 'react';
import { fetchAllBookings } from '../services/api';
import AdminLayout from '../components/AdminLayout';
import styles from './AdminDashboard.module.css';

const CustomerDirectory = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      const response = await fetchAllBookings();
      // Extract unique customers from bookings
      const uniqueCustomers = [];
      const emails = new Set();

      response.data.forEach(booking => {
        if (!emails.has(booking.email)) {
          emails.add(booking.email);
          uniqueCustomers.push({
            name: booking.name,
            email: booking.email,
            totalSpent: response.data
              .filter(b => b.email === booking.email && b.status === 'confirmed')
              .reduce((acc, b) => acc + b.totalPrice, 0),
            bookingCount: response.data.filter(b => b.email === booking.email).length
          });
        }
      });
      
      setCustomers(uniqueCustomers);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading-container">Loading Customers...</div>;

  return (
    <AdminLayout>
      <h1>Customer Directory</h1>
      <p style={{ marginBottom: '20px', color: '#7f8c8d' }}>
        Total unique customers derived from booking history: {customers.length}
      </p>

      <div className={styles.tableContainer}>
        <table className={styles.adminTable}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Total Bookings</th>
              <th>Total Spent</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer, index) => (
              <tr key={index}>
                <td>{customer.name}</td>
                <td>{customer.email}</td>
                <td>{customer.bookingCount}</td>
                <td style={{ fontWeight: 'bold', color: 'var(--secondary-color)' }}>
                  ₹{customer.totalSpent}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {customers.length === 0 && (
          <div style={{ textAlign: 'center', padding: '20px', color: '#7f8c8d' }}>
            No customer data available yet.
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default CustomerDirectory;
