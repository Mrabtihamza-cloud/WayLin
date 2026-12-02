import axios from 'axios';

const api = axios.create({
  baseURL: 'https://way-lin-bsii.vercel.app/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const getCars = (filters = {}) => api.get('/cars', { params: filters });
export const getCarById = (id) => api.get(`/cars/${id}`);
export const createBooking = (data) => api.post('/bookings', data);
export const login = (data) => api.post('/auth/login', data);
export const register = (data) => api.post('/auth/register', data);