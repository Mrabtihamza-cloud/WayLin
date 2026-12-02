import axios from 'axios';

// ⚠️ هنا حطينا الرابط ديال الـ Backend ديالك مباشرة
const api = axios.create({
  baseURL: 'https://way-lin-bsii.vercel.app/api', 
});

// هاد الـ Interceptor كيزيد الـ Token أوتوماتيكياً مع كل طلب
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// دوال السيارات
export const getCars = (filters = {}) => api.get('/cars', { params: filters });
export const getCarById = (id) => api.get(`/cars/${id}`);

// دوال الحجوزات
export const createBooking = (data) => api.post('/bookings', data);

// دوال المصادقة (Authentication)
export const login = (data) => api.post('/auth/login', data);
export const register = (data) => api.post('/auth/register', data);s