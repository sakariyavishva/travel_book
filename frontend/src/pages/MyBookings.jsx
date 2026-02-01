import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchMyBookings } from '../services/api';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const getBookings = async () => {
      try {
        const response = await fetchMyBookings();
        setBookings(response.data);
      } catch (err) {
        setError('Failed to load your bookings.');
      } finally {
        setLoading(false);
      }
    };
    getBookings();
  }, []);

  const handleEdit = (booking) => {
    if (booking.status === 'requested') {
      navigate(`/booking/${booking.packageId}`, { state: { booking } });
    } else {
      alert('You can only edit bookings with "requested" status.');
    }
  };

  if (loading) return <div className="loading-container">Loading your bookings...</div>;
  if (error) return <div className="error-container error-text">{error}</div>;

  return (
    <div className="container">
      <h1>My Bookings</h1>
      {bookings.length === 0 ? (
        <p>You have no booking requests yet.</p>
      ) : (
        <div style={{ marginTop: '20px' }}>
          {bookings.map((booking) => (
            <div key={booking._id} style={{ background: 'white', padding: '20px', borderRadius: '8px', marginBottom: '15px', border: '1px solid #ddd' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3>{booking.packageName}</h3>
                  <p>Date: {new Date(booking.travelDate).toLocaleDateString()}</p>
                  <p>Persons: {booking.persons}</p>
                  <p>Total: ₹{booking.totalPrice}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontWeight: 'bold', textTransform: 'uppercase', color: booking.status === 'confirmed' ? 'var(--success-color)' : booking.status === 'cancelled' ? 'var(--accent-color)' : 'var(--warning-color)' }}>
                    Status: {booking.status}
                  </p>
                  {booking.status === 'requested' && (
                    <button onClick={() => handleEdit(booking)} className="btn-primary" style={{ marginTop: '10px' }}>
                      Edit Request
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
