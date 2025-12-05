// api/axiosInstance.js
import axios from 'axios';
import { API_BASE_URL } from './config';
import { getToken } from '../utils/storage';
import { API_ENDPOINTS } from './endpoints';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to every request except SEND_OTP & VERIFY_OTP
axiosInstance.interceptors.request.use(
  async (config) => {
    const excludedEndpoints = [API_ENDPOINTS.SEND_OTP, API_ENDPOINTS.VERIFY_OTP];

    const isExcluded = excludedEndpoints.some((endpoint) =>
      config.url.includes(endpoint.replace(API_BASE_URL, ''))
    );

    if (!isExcluded) {
      const token = await getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
