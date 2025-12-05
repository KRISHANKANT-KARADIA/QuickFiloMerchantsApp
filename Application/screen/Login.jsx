import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
  KeyboardAvoidingView,
  Platform, DevSettings, Animated, ActivityIndicator
} from 'react-native';
import Toast from 'react-native-toast-message';
import DeviceInfo from 'react-native-device-info';
import { Image } from "react-native-animatable";
import Ionicons from "react-native-vector-icons/Ionicons";
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from "@react-navigation/native";
import ColorPath from '../constant/ColorPath';
import SendOtpViewModel from './SendOtpViewModel';
import Loader from './Loader';
const Login = () => {
  const [isChecked, setIsChecked] = useState(false);
  const floatAnim = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation();


  const {
    mobile,
    setMobile,
    deviceId,
    setDeviceId,
    loading,
    requestOtp,
  } = SendOtpViewModel();


  useEffect(() => {
    const init = async () => {
      const id = await DeviceInfo.getUniqueId();
      console.log("device_id", id)
      // Toast.show({
      //   type: 'success',
      //   text1: 'Device Id '+id,
      //   position: 'bottom',
      // });
      setDeviceId(id);
    };


    init();
  }, []);

  const handlePress = async () => {
    if (!isChecked) {
      Toast.show({
        type: 'error',
        text1: 'Please agree to the Terms and Conditions',
        position: 'bottom',
      });
      return;
    }

    if (mobile.length !== 10 || !/^\d{10}$/.test(mobile)) {
      Toast.show({
        type: 'error',
        text1: 'Please enter a valid 10-digit phone number',
        position: 'bottom',
      });
      return;
    }

    try {
      const response = await requestOtp();

      if (response?.success) {
        Toast.show({
          type: 'success',
          text1: response.message || 'OTP sent successfully',
          position: 'bottom',
        });
        navigation.navigate('Otp', { phoneNumber: mobile, deviceId });
      } else {
        Toast.show({
          type: 'error',
          text1: response?.message || 'Failed to send OTP',
          position: 'bottom',
        });
      }
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: 'Something went wrong',
        position: 'bottom',
      });
      console.log('Error:', err?.message || err);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 120 : 0} // adjust karo agar iOS me jyada neeche aa rha ho
    >
      {/* <StatusBar translucent={true} backgroundColor={'transparent'} barStyle=" light-content" /> */}
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}  >

          {/* Top Image with Gradient */}
          <LinearGradient style={styles.backgroundColorImg} colors={['#07C0F6', '#90F5B9', '#CBF6A7']}>
            <Animated.View style={{ transform: [{ translateY: floatAnim }] }}>
              <Image
                source={require("../assets/quick/loginn.png")}
                style={styles.image}
                resizeMode="contain"
              />
            </Animated.View>
          </LinearGradient>

          <View style={styles.bothside}>
            {/* Greeting */}
            <View style={styles.greeting}>
              <Text style={styles.hi}>Hi, Welcome Merchant App! <Text style={styles.wave}>👋</Text></Text>
              {/* <Text style={styles.sub}>Lorem ipsum dolor sit amet, consectetur</Text> */}
            </View>

            {/* Input label */}
            <Text style={styles.label}>Enter 10 digit mobile number lorem</Text>

            {/* Input box */}
            <View style={styles.inputRow}>
              <View style={styles.prefix}>
                <Text style={styles.prefixText}>+91</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="Phone Number"
                keyboardType="phone-pad"
                maxLength={10}
                value={mobile}
                onChangeText={setMobile}
              />
            </View>

            {/* Checkbox */}
            <View style={styles.checkboxRow}>
              <TouchableOpacity
                style={[styles.checkbox, isChecked && styles.checkedCheckbox]}
                onPress={() => setIsChecked(!isChecked)}
              >
                {isChecked && <Text style={styles.checkmark}>✓</Text>}
              </TouchableOpacity>

              <Text style={styles.checkboxText}>
                I agree to the <Text style={styles.bold}>terms and conditions</Text>
              </Text>
            </View>

            {/* Continue button */}
            {isChecked ? (
              <TouchableOpacity disabled={loading} onPress={handlePress} style={styles.button}>
                <LinearGradient
                  colors={['#07C0F6', '#90F5B9', '#CBF6A7']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={StyleSheet.absoluteFillObject}
                />
                <Text style={styles.signUpText}>Send OTP</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={[styles.button, { backgroundColor: '#d4d4d4ff' }]} disabled>
                <Text style={styles.signUpText}>Send OTP</Text>
              </TouchableOpacity>
            )}
          </View>
          {loading && (
            <View style={styles.loaderOverlay}>
              <ActivityIndicator size="large" />
            </View>
          )}
        </View>
      </ScrollView>

    </KeyboardAvoidingView>
  );




};

export default Login;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#CBF6A7',
  },
  bothside: {
    paddingHorizontal: 15,
  },
  backgroundColorImg: {
    borderBottomLeftRadius: 600,
    width: "100%",
    marginBottom: 30,
  },
  image: {
    width: "100%",
    height: 450,
  },
  greeting: {
    marginTop: 0,
    marginBottom: 24,
  },
  hi: {
    fontSize: 25,
    fontWeight: "600",
    color: ColorPath.TEXT,
    fontFamily: 'DM Sans Regular',
  },
  wave: {
    fontSize: 22,
    fontFamily: 'DM Sans Regular',
  },
  sub: {
    marginTop: 6,
    color: ColorPath.gray,
    fontSize: 13,
    fontFamily: 'DM Sans Regular',
  },
  label: {
    marginTop: 10,
    marginBottom: 8,
    fontSize: 13,
    color: "#333",
    fontWeight: "600",
    fontFamily: 'DM Sans Regular',
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: ColorPath.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E8E8E8",
    paddingHorizontal: 12,
    height: 52,
    marginBottom: 18,
  },
  prefix: {
    paddingRight: 12,
    borderRightWidth: 1,
    borderRightColor: "#F0F0F0",
    height: "100%",
    justifyContent: "center",
  },
  prefixText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "600",
  },
  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: ColorPath.TEXT,
  },
  checkboxRow: {
    flexDirection: "row",
    marginBottom: 22,
    alignItems: "center",
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#D0D6DA",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
    backgroundColor: "#FFF",
  },
  checkboxChecked: {
    backgroundColor: ColorPath.purple,
    borderColor: ColorPath.purple,
  },
  checkboxText: {
    flex: 1,
    marginLeft: 12,
    color: "#6a6a6a",
    fontSize: 12,
    lineHeight: 18,
  },
  button: {
    marginTop: 8,
    height: 52,
    borderRadius: 0,
    backgroundColor: ColorPath.themeColor,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,

    borderWidth: 2,
    borderColor: "#525252ff",
    shadowColor: '#ffffffff',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,

  },
  buttonDisabled: {
    opacity: 0.5,
  },
  signUpText: {
    color: "#ffffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  loaderOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
});