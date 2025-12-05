import React, { useRef, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  SafeAreaView,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import axios from 'axios';
import { VerifyOtpViewModel } from './VerifyOtpViewModel';
import { storeToken, storeVendor } from '../utils/storage';
import LinearGradient from 'react-native-linear-gradient';
const { width } = Dimensions.get('window');

export default function Otp() {
  const [otp, setOtp] = useState(Array(6).fill(''));
  const [timer, setTimer] = useState(60);
  const [isInitialized, setIsInitialized] = useState(false);
  const [loadingResend, setLoadingResend] = useState(false);

  const inputRefs = useRef([]);
  const navigation = useNavigation();
  const route = useRoute();
  const { phoneNumber, deviceId } = route.params;

  const { loading: verifying, verifyOtp } = VerifyOtpViewModel();

  useEffect(() => {
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (timer === 0) return;
    const countdown = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(countdown);
  }, [timer]);

  const handleChange = (value, index) => {
    if (value !== '' && !/^\d$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value !== '' && index < newOtp.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
    if (value === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleKeyPress = ({ nativeEvent }, index) => {
    if (nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
      const newOtp = [...otp];
      newOtp[index - 1] = '';
      setOtp(newOtp);
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleLogin = async () => {
    console.log("phone number ", phoneNumber);
    const enteredOtp = otp.join('');
    if (enteredOtp.length !== 6) {
      Toast.show({
        type: 'error',
        text1: 'Please enter complete OTP',
        position: 'bottom',
      });
      return;
    }

    try {
      const res = await verifyOtp(phoneNumber, enteredOtp, deviceId);
      if (res.success) {

        console.log("OTP Verify Response:", res);

        await storeToken(res.token);
        await storeVendor(res.vendorid);
        Toast.show({
          type: 'success',
          text1: 'OTP Verified Successfully!',
          position: 'bottom',
        });

        const status = res?.vendor_journey_status;
        if (status === "3") {
          Toast.show({
            type: 'success',
            text1: 'OTP Verified Successfully!',
            position: 'bottom',
          });

          navigation.reset({
            index: 0,
            routes: [{ name: "BottomTabs" }],
          });
        }

        else if (status === "4") {
          Toast.show({
            type: 'success',
            text1: 'OTP Verified Successfully!',
            position: 'bottom',
          });

          navigation.reset({
            index: 0,
            routes: [{ name: "BottomTabs" }],
          });
        }

        else if (status === "1") {
          Toast.show({
            type: 'success',
            text1: 'OTP Verified Successfully!',
            position: 'bottom',
          });
          navigation.navigate('BusinessKYC', { phoneNumber });
        }
        else if (status === "2") {
          Toast.show({
            type: 'success',
            text1: 'OTP Verified Successfully!',
            position: 'bottom',
          });
          navigation.replace('BusinessCategory');
        }
        else if (status === "5") {
          Toast.show({
            type: 'success',
            text1: 'OTP Verified Successfully!',
            position: 'bottom',
          });
          navigation.replace('CibilPending', { status });
        }
        else if (status === "8") {
          Toast.show({
            type: 'success',
            text1: 'OTP Verified Successfully!',
            position: 'bottom',
          });
          navigation.replace('CibilPending', { status });

        }

        else if (status === "6" || status === "7" || status === "9") {
          Toast.show({
            type: 'success',
            text1: 'OTP Verified Successfully!',
            position: 'bottom',
          });
          navigation.replace('FIStatus', { status });
        }

        else if (status === "10") {
          Toast.show({
            type: 'success',
            text1: 'OTP Verified Successfully!',
            position: 'bottom',
          });
          navigation.replace('Blocked');
        }
        else {
          // navigation.navigate('BusinessKYC', { phoneNumber });
          navigation.replace('Login');
        }


      } else {
        Toast.show({
          type: 'error',
          text1: res.message || 'OTP Verification Failed',
          position: 'bottom',
        });
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error verifying OTP',
        position: 'bottom',
      });
      console.log('Verify OTP Error:', error?.message || error);
    }
  };

  const handleResendOtp = async () => {
    if (!isInitialized) return;
    setOtp(Array(6).fill(''));
    setTimer(60);
    inputRefs.current[0]?.focus();
    setLoadingResend(true);

    try {
      const response = await axios.post(
        'https://api.pamit.in/api/v1/vendor/auth/send-otp',
        {
          mobile: phoneNumber,
          role: 'customer',
          device_id: deviceId,
        }
      );

      if (response.data?.success) {
        Toast.show({
          type: 'success',
          text1: response.data.message || 'OTP sent successfully',
          position: 'bottom',
        });
      } else {
        Toast.show({
          type: 'error',
          text1: response.data?.message || 'Failed to resend OTP',
          position: 'bottom',
        });
      }
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: 'Something went wrong',
        position: 'bottom',
      });
      console.log('Resend OTP Error:', err?.response?.data || err.message);
    } finally {
      setLoadingResend(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#CBF6A7' }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Verify Mobile</Text>
          </View>

          <Text style={styles.instruction}>
            Enter the 6-digit code sent to{' '}
            <Text style={{ fontWeight: 'bold' }}>{String(phoneNumber)}</Text>
          </Text>

          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => (inputRefs.current[index] = ref)}
                value={digit}
                onChangeText={(value) => handleChange(value, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                keyboardType="number-pad"
                maxLength={1}
                style={styles.otpInput}
                autoFocus={index === 0}
              />
            ))}
          </View>

          <Text style={styles.timerText}>
            {timer > 0
              ? `Expires in 00:${timer < 10 ? `0${timer}` : timer}`
              : 'OTP Expired'}
          </Text>

          <TouchableOpacity
            style={styles.continueButton}
            onPress={handleLogin}
            activeOpacity={0.8}
            disabled={verifying}
          >
            <LinearGradient
              colors={['#07C0F6', '#90F5B9', '#CBF6A7']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFillObject}
            />
            {verifying ? (
              <View style={styles.loaderContainer}>
                <ActivityIndicator size="small" color="#fff" />
                <Text style={styles.buttonText}>  Verifying...</Text>
              </View>
            ) : (
              <Text style={styles.buttonText}>Continue</Text>
            )}
          </TouchableOpacity>

          {timer === 0 && (
            <View style={styles.resendWrapper}>
              <TouchableOpacity
                onPress={handleResendOtp}
                activeOpacity={0.7}
                disabled={loadingResend}
              >
                <Text style={styles.resendText}>
                  Didn’t receive code?{' '}
                  <Text style={{ fontWeight: '500', color: '#2E2F3A' }}>
                    {loadingResend ? 'Sending...' : 'Resend Code'}
                  </Text>
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
      <Toast />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { padding: 24, justifyContent: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', width: '100%', marginBottom: 24 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1F2C37', marginRight: 'auto', marginLeft: 'auto', marginTop: 30, letterSpacing: 1 },
  instruction: { fontSize: 14, textAlign: 'center', color: '#78828A', marginBottom: 20, fontWeight: '600' },
  otpContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16, paddingHorizontal: 10 },
  otpInput: { width: width * 0.12, height: width * 0.12, borderRadius: 10, borderWidth: 1, borderColor: '#ddd', textAlign: 'center', fontSize: 20, backgroundColor: '#F9F9F9' },
  timerText: { textAlign: 'center', color: 'red', fontSize: 14, marginBottom: 24 },
  continueButton: {
    width: '100%', paddingVertical: 14, borderRadius: 0, marginTop: 20, alignItems: 'center', justifyContent: 'center', borderWidth: 2,
    borderColor: "#525252ff",
    shadowColor: '#ffffffff',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  loaderContainer: { flexDirection: 'row', alignItems: 'center' },
  resendWrapper: { alignItems: 'center', marginTop: 10 },
  resendText: { textAlign: 'center', color: '#78828A', fontSize: 14 },
});