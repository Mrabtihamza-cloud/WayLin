import axios from 'axios';

// 1. إنشاء نسخة من axios مع الرابط الأساسي
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// 2. إضافة Interceptor (اعتراض) باش نزيدو الـ Token مع كل طلب
api.interceptors.request.use(
  (config) => {
    // كنقلبو على الـ Token فـ الـ LocalStorage
    const token = localStorage.getItem('token');
    
    // يلا كان الـ Token كاين، كنزيدوه فـ الـ Headers
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 3. تصدير الدوال اللي غادي نستعملو فـ الصفحات
export const getCars = (filters = {}) => api.get('/cars', { params: filters });
export const getCarById = (id) => api.get(`/cars/${id}`);
export const createBooking = (data) => api.post('/bookings', data);

// دوال الـ Authentication الجديدة
export const login = (data) => api.post('/auth/login', data);
export const register = (data) => api.post('/auth/register', data);