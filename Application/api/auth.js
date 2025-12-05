// api/auth.js
import axiosInstance from './axiosInstance';
import { API_ENDPOINTS } from './endpoints';
import axios from 'axios';

export const sendOtp = async (mobile) => {
  const { data } = await axiosInstance.post(API_ENDPOINTS.SEND_OTP, { mobile });
  return data;
};


export const verifyOtp = async (mobile, otp) => {
  const response = await axios.post(API_ENDPOINTS.VERIFY_OTP, { mobile, otp });
  return response.data;
};