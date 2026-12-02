import axios from 'axios';

// إنشاء نسخة من axios مع الرابط الأساسي ديال الـ Backend
const api = axios.create({
  baseURL: 'https://way-lin-bsii.vercel.app/api',
});

// دالة جلب السيارات مع الفلترة
export const getCars = (filters = {}) => {
  return api.get('/cars', { params: filters });
};

// دالة جلب سيارة واحدة
export const getCarById = (id) => {
  return api.get(`/cars/${id}`);
};

// دالة إنشاء حجز
export const createBooking = (data) => {
  return api.post('/bookings', data);
};