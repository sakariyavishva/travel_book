import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Add token to requests if available
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Travel Packages
export const fetchPackages = () => API.get('/packages');
export const fetchPackageById = (id) => API.get(`/packages/${id}`);

// Bookings
export const createBooking = (bookingData) => API.post('/bookings', bookingData);
export const fetchMyBookings = () => API.get('/bookings/my');
export const updateBooking = (id, bookingData) => API.put(`/bookings/${id}`, bookingData);

// Admin Actions
export const adminLogin = (credentials) => API.post('/auth/login', credentials);
export const registerUser = (userData) => API.post('/auth/register', userData);
export const fetchAllBookings = () => API.get('/bookings/admin');
export const updateBookingStatus = (id, status) => API.patch(`/bookings/admin/${id}/status`, { status });

// Package Management
export const createPackage = (packageData) => API.post('/packages', packageData);
export const updatePackage = (id, packageData) => API.put(`/packages/${id}`, packageData);
export const deletePackage = (id) => API.delete(`/packages/${id}`);

export default API;
