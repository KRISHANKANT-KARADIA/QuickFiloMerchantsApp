import { AxiosError } from 'axios';
import { apiClient } from './apiClient';

export interface SendOtpRequest {
  mobile: string;
  name: string;
  email: string;
  role: string;
  device_id: string;
}

export const sendOtp = async (
  payload: SendOtpRequest
): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await apiClient.post('/api/v1/auth/send-otp', payload);
    console.log('Raw API Response:', response);
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;

    const errorMessage =
      (axiosError?.response?.data as { message?: string })?.message || // <-- this is the real message
      axiosError?.message ||                 // fallback to Axios message
      'Something went wrong';               // ultimate fallback

    console.log('API Error in sendOtp:', errorMessage);

    throw new Error(errorMessage);
  }
};
