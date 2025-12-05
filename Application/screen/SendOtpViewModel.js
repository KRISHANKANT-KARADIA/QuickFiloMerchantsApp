// SendOtpViewModel.js
import { useState } from 'react';
import axios from 'axios';

const SendOtpViewModel = () => {
  const [mobile, setMobile] = useState ('');
  const [deviceId, setDeviceId] = useState('');
  const [loading, setLoading] = useState(false);

  const requestOtp = async () => {
    setLoading(true);
    try {
      const response = await axios.post('https://api.pamit.in/api/v1/vendor/auth/send-otp', {
        mobile, 
        role: 'customer', 
        device_id: deviceId, 
      });

      console.log('API Response:', response.data); 

      return {
        success: response.data?.success,
        message: response.data?.message,
      };
    } catch (error) {
      console.log('API Error:', error);
      return {
        success: false,
        message: error,
      };
    } finally {
      setLoading(false);
    }
  };

  return {
    mobile,
    setMobile,
    deviceId,
    setDeviceId,
    loading,
    requestOtp,
  };
};

export default SendOtpViewModel;
