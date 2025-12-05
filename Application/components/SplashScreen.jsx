import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ActivityIndicator, Image, Text, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient';
import { version } from '../../package.json';
import { useVersionCheckViewModel } from './useVersionCheckViewModel';

export default function SplashScreen({ navigation }) {
  const { checkVersion, error } = useVersionCheckViewModel();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const startApp = async () => {
      try {
        // Step 1: Version check
        const isVersionValid = await checkVersion();
        if (!isVersionValid) {
          Alert.alert('Update Required', error || 'Invalid version');
          return;
        }

        // Step 2: Get token from storage
        const token = await AsyncStorage.getItem('authToken');
        if (!token) {
          navigation.replace('Login');
          return;
        }

        // Step 3: Fetch vendor details
        const response = await fetch(
          'https://api.pamit.in/api/v1/vendor/get-vendor-details',
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (!response.ok) {
          throw new Error('Failed to fetch vendor details');
        }

        // Parse JSON from response
        const data = await response.json();

        // Log vendor details
        console.log('Vendor Details Response:', data);
        const status = data.vendor?.vendor_journey_status;

        // Step 4: Navigate based on vendor_journey_status
        switch (status) {
          case "1":

            navigation.replace('BusinessKYC');
            break;
          case "2":
            navigation.replace('BusinessCategory');
            break;
          case "3":
            navigation.replace('BottomTabs');
            break;
          case "4":
            navigation.replace('BottomTabs');
            break;
          case "5":
            navigation.replace('CibilPending', { status: 5 });
            break;
          case "6":
            navigation.replace('FIStatus', { status: 6 });
            break;
          case "7":
            navigation.replace('FIStatus', { status: 7 });
            break;
          case "8":
            navigation.replace('CibilPending', { status: 8 });
            break;
          case "9":
            navigation.replace('FIStatus', { status: 9 });
            break;
          case "10":
            navigation.replace('Blocked');
            break;
          default:
            navigation.replace('Login');
            break;
        }
      } catch (err) {
        console.log('SplashScreen Error:', err.message);
        Alert.alert('Error', err.message);
        navigation.replace('Login');
      } finally {
        setLoading(false);
      }
    };

    startApp();
  }, [navigation]);

  return (
    // <LinearGradient colors={['#ffffffff', '#ffffffff']} style={styles.container}>
    //   <Image source={require('../assets/images/logo.png')} style={styles.logo} />
    //   {loading && <ActivityIndicator size="large" color="#ffffff" />}
    //   <Text style={styles.welcome}>Welcome to DDM Pay Merchant</Text>
    //   <Text style={styles.versionText}>Version: {version}</Text>
    // </LinearGradient>



    <View style={styles.container}>
      {/* Background Image */}
      {/* <StatusBar translucent={true} backgroundColor={'transparent'} barStyle=" light-content" /> */}
      <Image
        source={require('../assets/quick/SplashScreen.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      {/* Overlay Content */}
      <View style={styles.overlay}>
        {loading && <ActivityIndicator size="large" color="#ffffff" />}
        <Text style={styles.versionText}>Version: {version}</Text>
      </View>
    </View>

  );
}

const styles = StyleSheet.create({
  // container: {
  //   flex: 1,
  //   justifyContent: 'center',
  //   alignItems: 'center',
  // },
  // logo: {
  //   width: 250,
  //   height: 250,
  //   resizeMode: 'contain',
  //   marginBottom: 20,
  //   marginTop: -100
  // },
  versionText: {
    position: 'absolute',
    bottom: 20,
    fontSize: 14,
    color: '#999',
  },

  // welcome: {
  //   fontSize: 14,
  //   color: '#4F3D56',
  //   fontWeight: '700',
  //   marginBottom: 10,
  //   marginTop: -120
  // },



  container: {
    flex: 1,
    position: 'relative',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    bottom: 50,
    width: '100%',
    alignItems: 'center',
  },
  // versionText: {
  //   color: '#878787ff',
  //   fontSize: 16,
  //   marginTop: 11,
  //   fontWeight: '600',
  // },
});
