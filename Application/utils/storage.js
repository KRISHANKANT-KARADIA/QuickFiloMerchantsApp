import AsyncStorage from '@react-native-async-storage/async-storage';

// Save token
export const storeToken = async (token) => {
  try {
    await AsyncStorage.setItem('authToken', token);
  } catch (error) {
    console.error('Error storing token:', error);
  }
};

export const storeVendor = async (vendorid) => {
  try {
    await AsyncStorage.setItem('vendorid', vendorid);
  } catch (error) {
    console.error('Error storing vendorid:', error);
  }
};



// Store user Status

export const storeUserStatus = async (status) => {
  try {
    await AsyncStorage.setItem('userStatus', status.toString());
  } catch (error) {
    console.error('Error storing user status:', error);
  }
};

// Get token
export const getToken = async () => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    return token;
  } catch (error) {
    console.error('Error getting token:', error);
    return null;
  }
};

// Remove token (for logout)
export const removeToken = async () => {
  try {
    await AsyncStorage.removeItem('authToken');
  } catch (error) {
    console.error('Error removing token:', error);
  }
};
