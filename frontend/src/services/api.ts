import axios from 'axios';

// Railway backend URL (fallback if VITE_API_URL is not set)
const RAILWAY_BACKEND_URL = 'https://feedback-system-backend-production.up.railway.app/api';

// Use VITE_API_URL if set, otherwise fallback to Railway backend
// This works in both development and production
const baseURL = import.meta.env.VITE_API_URL || RAILWAY_BACKEND_URL;

// Debug: Log the API base URL
if (import.meta.env.DEV) {
  console.log('API Base URL:', baseURL);
  console.log('VITE_API_URL set:', !!import.meta.env.VITE_API_URL);
}

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
const token = localStorage.getItem('token');
if (token) {
  api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

export default api;

