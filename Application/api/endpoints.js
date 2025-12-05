import { API_BASE_URL } from './config';

export const API_ENDPOINTS = {
  VERSION: `${API_BASE_URL}/customer/version`,
  SEND_OTP: `${API_BASE_URL}/customer/auth/send-otp`,
  VERIFY_OTP: `${API_BASE_URL}/customer/auth/verify-otp`,

   COUNTRY_SELECTION: `${API_BASE_URL}/countries/add`, // Country Selection
   PARTIAL_PROFILE_REGISTRATION: `${API_BASE_URL}/customer/add/partial/profile`, // Partial Profile registration

  //  Get User Status
   USER_STATUS: `${API_BASE_URL}/customer/getdetails`,
};
