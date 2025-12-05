import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'https://api.pamit.in', 
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});
