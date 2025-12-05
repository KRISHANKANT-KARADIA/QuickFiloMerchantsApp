import { useState } from 'react';
import axios from 'axios';
import { version as localVersion } from '../../package.json'; // Adjust path if needed

interface VersionResponse {
  status: boolean;
  version: string;
  message: string;
}

export const useVersionCheckViewModel = () => {
  const [loading, setLoading] = useState(false);
  const [serverVersion, setServerVersion] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const checkVersion = async (): Promise<boolean> => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get<VersionResponse>('https://api.pamit.in/api/v1/vendor/vension');
      const data = response.data;

      setServerVersion(data.version);
      setMessage(data.message);

      // Optional: check if local version matches server version
      if (data.version === localVersion) {
        return true;
      } else {
        setError('App version mismatch. Please update.');
        return false;
      }
    } catch (err: any) {
      setError('Failed to fetch version info');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    serverVersion,
    message,
    checkVersion,
  };
};
