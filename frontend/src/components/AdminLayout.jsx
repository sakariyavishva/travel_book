import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from '../pages/AdminDashboard.module.css';

const AdminLayout = ({ children }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className={styles.adminContainer}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>Travel Admin</div>
        <nav className={styles.sidebarNav}>
          <NavLink 
            to="/admin/dashboard" 
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
            end
          >
            📊 Dashboard
          </NavLink>
          <NavLink 
            to="/admin/bookings" 
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
          >
            📅 Bookings
          </NavLink>
          <NavLink 
            to="/admin/packages" 
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
          >
            📦 Packages
          </NavLink>
          <NavLink 
            to="/admin/customers" 
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
          >
            👥 Customers
          </NavLink>
        </nav>
        <div style={{ padding: '20px' }}>
          <button 
            onClick={handleLogout} 
            className="btn-accent" 
            style={{ width: '100%', padding: '10px' }}
          >
            Logout
          </button>
        </div>
      </aside>
      <main className={styles.mainContent}>
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
