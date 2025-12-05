// VerifyOtpViewModel.ts
import { useState } from 'react';
import { AxiosError } from 'axios';
import { apiClient } from '../services/apiClient';

// Request payload interface
interface VerifyOtpRequest {
  mobile: string;
  otp: string;
  device_id: string;
}

// API response interface
interface VerifyOtpResponse {
  success: boolean;
  message: string;
  token?: string;
  userid?: string;
}

// Actual API call
const verifyOtpApi = async (payload: VerifyOtpRequest): Promise<VerifyOtpResponse> => {
  console.log('Verify OTP Request Payload:', payload);

  try {
    const response = await apiClient.post('/api/v1/vendor/auth/verify-otp', payload);
    console.log('Verify OTP Response:', response.data);
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;
    const errorMessage =
      (axiosError?.response?.data as { message?: string })?.message ||
      axiosError?.message ||
      'OTP verification failed';

    console.log('Verify OTP API Error:', errorMessage);
    throw new Error(errorMessage);
  }
};

// ViewModel Hook
export const VerifyOtpViewModel = () => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [token, setToken] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  // Function to call from UI
  const verifyOtp = async (
    mobile: string,
    otp: string,
    device_id: string
  ): Promise<VerifyOtpResponse> => {
    setLoading(true);
    setMessage('');
    setError('');

    try {
      const res = await verifyOtpApi({ mobile, otp, device_id });
      console.log('Verify OTP Result in ViewModel:', res);

      if (res.success) {
        setMessage(res.message);
        setToken(res.token || null);
        setUserId(res.userid || null);
      } else {
        setError(res.message || 'OTP verification failed');
      }

      return res;
    } catch (err: any) {
      console.log('Verify OTP Catch Error in ViewModel:', err.message || err);
      setError(err.message || 'OTP verification failed');
      return { success: false, message: err.message || 'OTP verification failed' };
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    message,
    error,
    token,
    userId,
    verifyOtp,
  };
};
