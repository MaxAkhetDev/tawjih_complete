import axios from "axios";

// Create a configured axios instance
const Axios = axios.create({
  baseURL: process.env.REACT_APP_BASE_URL, // e.g., process.env.REACT_APP_BASE_URL/api
});

// Automatically attach Bearer token from localStorage
Axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default Axios;
