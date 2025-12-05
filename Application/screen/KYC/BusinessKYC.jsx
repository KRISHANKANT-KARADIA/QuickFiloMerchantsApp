import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  Animated,
  Dimensions,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,BackHandler
} from 'react-native';
import * as Animatable from 'react-native-animatable';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useRoute } from '@react-navigation/native';
import ColorPath from '../../constant/ColorPath';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

// ✅ Floating Label Input
const FloatingLabelInput = ({
  label,
  value,
  onChangeText,
  secureTextEntry,
  multiline,
  keyboardType,
  maxLength,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const animatedIsFocused = new Animated.Value(value === '' ? 0 : 1);

  useEffect(() => {
    Animated.timing(animatedIsFocused, {
      toValue: isFocused || value !== '' ? 1 : 0,
      duration: 180,
      useNativeDriver: false,
    }).start();

     const backAction = () => {
      // Return true to disable back button
      // Return false to allow default behavior
      return true; 
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    // Cleanup listener when component unmounts
    return () => backHandler.remove();
  }, [isFocused, value]);

  const labelStyle = {
    position: 'absolute',
    left: 12,
    top: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: [14, -8],
    }),
    fontSize: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: [15, 12],
    }),
    backgroundColor: '#f6f4f3',
    paddingHorizontal: 4,
    color: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: ['#7e7e7e', '#464646'],
    }),
  };

  return (
    <View style={[styles.inputContainer, multiline && { height: 100 }]}>
      <Animated.Text style={labelStyle}>{label}</Animated.Text>
      <TextInput
        style={[styles.input, multiline && { height: 90, textAlignVertical: 'top' }]}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        secureTextEntry={secureTextEntry}
        multiline={multiline}
        keyboardType={keyboardType}
        maxLength={maxLength}
      />
    </View>
  );
};

const BusinessKYC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { phoneNumber } = route.params || {};

  const [vendorName, setVendorName] = useState('');
  const [vendorEmail, setVendorEmail] = useState('');
  const [shopName, setShopName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [address, setAddress] = useState('');
  const [gstin, setGstin] = useState('');

  const [alertMessage, setAlertMessage] = useState('');
  const [alertAnim] = useState(new Animated.Value(-80));

  const showAlert = (message) => {
    setAlertMessage(message);
    Animated.timing(alertAnim, {
      toValue: 20, // slide up from bottom
      duration: 300,
      useNativeDriver: false,
    }).start(() => {
      setTimeout(() => {
        Animated.timing(alertAnim, {
          toValue: -80, // slide down
          duration: 300,
          useNativeDriver: false,
        }).start();
      }, 3000); // visible for 3 seconds
    });
  };

  useEffect(() => {
    const init = async () => {
      try {
        const token = await AsyncStorage.getItem('authToken');
        if (!token) navigation.replace('Login');
      } catch (err) {
        console.log('AsyncStorage Error:', err);
      }
    };
    init();
  }, []);

  const validateFields = () => {
    if (!vendorName || !vendorEmail || !shopName || !mobileNumber || !address || !gstin) {
      showAlert('All fields are required.');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(vendorEmail)) {
      showAlert('Please enter a valid email address.');
      return false;
    }

    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobileNumber)) {
      showAlert('Please enter a valid 10-digit mobile number.');
      return false;
    }

    const gstinRegex = /^[0-9]{2}[A-Z0-9]{10}[0-9A-Z]{3}$/i;
    if (!gstin) {
      showAlert('Please enter a valid GSTIN.');
      return false;
    }

    return true;
  };

  const handleNext = () => {
    if (validateFields()) {
      navigation.navigate('VendorBankDetails', {
        vendorName,
        vendorEmail,
        shopName,
        mobileNumber,
        address,
        gstin,
      });
    }
  };

  return (
     <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#f6f4f3' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Bottom Animated Alert */}
          <Animated.View style={[styles.alertContainer, { bottom: alertAnim }]}>
            <Text style={styles.alertText}>{alertMessage}</Text>
          </Animated.View>

          <Image
            source={require('../../assets/quick/logoqr.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.title}>BUSINESS KYC</Text>

          <Animatable.Text animation="fadeInLeft" style={styles.sectionTitle}>
            Vendor Details
          </Animatable.Text>

          {/* Inputs */}
          <FloatingLabelInput label="Vendor Name" value={vendorName} onChangeText={setVendorName} />
          <FloatingLabelInput label="Vendor Email" value={vendorEmail} onChangeText={setVendorEmail} />
          <FloatingLabelInput label="Shop Name" value={shopName} onChangeText={setShopName} />
          <FloatingLabelInput
            label="Shop Mobile Number"
            value={mobileNumber}
            onChangeText={(text) => setMobileNumber(text.replace(/[^0-9]/g, ''))}
            keyboardType="phone-pad"
            maxLength={10}
          />
          <FloatingLabelInput label="Address" value={address} onChangeText={setAddress} multiline />
          <FloatingLabelInput
            label="Shop GSTIN Number"
            value={gstin}
            onChangeText={(text) => setGstin(text.toUpperCase())}
            maxLength={15}
          />

          {/* Buttons */}
          <View style={styles.buttonRow}>
            <TouchableOpacity style={[styles.backButton, { opacity: 0.5 }]} disabled={true}>
              <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>

             
            <TouchableOpacity   style={styles.nextButton} onPress={handleNext}>
               <LinearGradient
                                colors={['#07C0F6', '#90F5B9', '#CBF6A7']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                              style={[StyleSheet.absoluteFillObject ,{borderRadius: 20}] }
                              />
                        <Text style={styles.nextText}>Next</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default BusinessKYC;

const styles = StyleSheet.create({
  scrollContent: { padding: 20, paddingBottom: 60 },
  logo: { width: 160, height: 80, alignSelf: 'center', marginBottom: 8, marginTop: 20 },
  title: { fontSize: 18, fontWeight: '600', color: '#11437E', textAlign: 'center', marginBottom: 20 },
  sectionTitle: { fontSize: 17, marginBottom: 15, color: '#333' },
  inputContainer: {
    borderWidth: 1,
    borderColor: '#b4b4b4',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingTop: 14,
    marginVertical: 9,
    height: 55,
    justifyContent: 'center',
  },
  input: { fontSize: 16, color: '#000', padding: 0, margin: 0 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 },
  backButton: { backgroundColor: '#fff', flex: 0.48, paddingVertical: 14, borderRadius: 50 },
  nextButton: { flex: 0.48, paddingVertical: 14, borderRadius: 50 },
  backText: { color: '#999', fontWeight: '500', textAlign: 'center' },
  nextText: { color: '#fff', fontWeight: '500', textAlign: 'center' },
  alertContainer: {
    position: 'absolute',
    width: width - 40,
    left: 20,
    backgroundColor: ColorPath.purple,
    padding: 12,
    borderRadius: 8,
    zIndex: 1000,
    elevation: 5,
    bottom: -80, 
  alignItems: 'center',
  },
  alertText: { color: '#fff', fontWeight: '500', textAlign: 'center' },
});









// // BusinessKYC.js
// import { useNavigation, useRoute } from '@react-navigation/native';
// import React, { useState, useEffect } from 'react';
// import {
//     View,
//     Text,
//     StyleSheet,
//     TouchableOpacity,
//     Image,
//     ScrollView,
//     Animated,
//     TextInput,
//     Alert,Dimensions 
// } from 'react-native';
// import * as Animatable from 'react-native-animatable';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import ColorPath from '../../constant/ColorPath';
// const { width } = Dimensions.get('window');

// const FloatingLabelInput = ({ label, value, onChangeText, secureTextEntry, multiline }) => {
//     const [isFocused, setIsFocused] = useState(false);
//     const animatedIsFocused = new Animated.Value(value === "" ? 0 : 1);

//     useEffect(() => {
//         Animated.timing(animatedIsFocused, {
//             toValue: isFocused || value !== "" ? 1 : 0,
//             duration: 180,
//             useNativeDriver: false,
//         }).start();
//     }, [isFocused, value]);

//     const labelStyle = {
//         position: "absolute",
//         left: 12,
//         top: animatedIsFocused.interpolate({
//             inputRange: [0, 1],
//             outputRange: [14, -8],
//         }),
//         fontSize: animatedIsFocused.interpolate({
//             inputRange: [0, 1],
//             outputRange: [15, 12],
//         }),
//         backgroundColor: "#f6f4f3",
//         paddingHorizontal: 4,
//         color: animatedIsFocused.interpolate({
//             inputRange: [0, 1],
//             outputRange: ["#7e7e7eff", "#464646ff"],
//         }),
//     };


  

//     return (
//         <View style={[styles.inputContainer, multiline && { height: 100 }]}>
//             <Animated.Text style={labelStyle}>{label}</Animated.Text>
//             <TextInput
//                 style={[styles.input, multiline && { height: 90, textAlignVertical: "top" }]}
//                 value={value}
//                 onChangeText={onChangeText}
//                 onFocus={() => setIsFocused(true)}
//                 onBlur={() => setIsFocused(false)}
//                 secureTextEntry={secureTextEntry}
//                 multiline={multiline}
//             />
//         </View>
//     );
// };

// const BusinessKYC = () => {
//     const navigation = useNavigation();
//     const route = useRoute();
//     const { phoneNumber } = route.params || {}; 

//     const [vendorName, setVendorName] = useState('');
//     const [vendorEmail, setVendorEmail] = useState('');
//     const [shopName, setShopName] = useState('');
//     const [mobileNumber, setMobileNumber] = useState();
//     const [address, setAddress] = useState('');
//     const [gstin, setGstin] = useState('');


//         const [alertMessage, setAlertMessage] = useState('');
//     const [alertAnim] = useState(new Animated.Value(-80));
//     const showAlert = (message) => {
//         setAlertMessage(message);
//         Animated.timing(alertAnim, {
//             toValue: 20,
//             duration: 300,
//             useNativeDriver: false,
//         }).start(() => {
//             setTimeout(() => {
//                 Animated.timing(alertAnim, {
//                     toValue: -80,
//                     duration: 300,
//                     useNativeDriver: false,
//                 }).start();
//             }, 3000); // 3 seconds
//         });
//     };
//     useEffect(() => {
//         const init = async () => {
//             try {
//                 const token = await AsyncStorage.getItem('authToken');
//                 if (!token) {
//                     navigation.replace('Login');
//                 }
//             } catch (err) {
//                 console.log("AsyncStorage Error:", err);
//             }
//         };
//         init();
//     }, []);

//     // Validation function
//     const validateFields = () => {
//         if (!vendorName.trim() || !vendorEmail.trim() || !shopName.trim() || !mobileNumber.trim() || !address.trim() || !gstin.trim()) {
//             showAlert("Validation Error ! All fields are required.");
//             return false;
//         }

//         // Email validation
//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         if (!emailRegex.test(vendorEmail)) {
//           showAlert("Validation Error! Please enter a valid email address.");
//             return false;
//         }

//         // Mobile number validation (10 digits)
//         const mobileRegex = /^[0-9]{10}$/;
//         if (!mobileRegex.test(mobileNumber)) {
//             showAlert("Validation Error! Please enter a valid 10-digit mobile number.");
//             return false;
//         }

       
//         const gstinRegex = /^[0-9]{2}[A-Z0-9]{10}[0-9A-Z]{3}$/i;
//         if (!gstinRegex.test(gstin)) {
//            showAlert("Validation Error! Please enter a valid GSTIN number.");
//             return false;
//         }

//         return true;
//     };

//     const handleNext = () => {
//         if (validateFields()) {
//             navigation.navigate('VendorBankDetails', {
             
//                 vendorName,
//                 vendorEmail,
//                 shopName,
//                 mobileNumber,
//                 address,
//                 gstin
//             });
//         }
//     };

//     return (
//         <ScrollView style={styles.container}>
//              <Animated.View style={[styles.alertContainer, { top: alertAnim }]}>
//                 <Text style={styles.alertText}>{alertMessage}</Text>
//             </Animated.View>
//             <Image
//                 source={require('../../assets/img/company_logo.png')}
//                 style={styles.logo}
//                 resizeMode="contain"
//             />
//             <Text style={styles.title}>BUSINESS KYC</Text>

//             <Animatable.Text animation="fadeInLeft" style={styles.sectionTitle}>
//                 Vendor Details
//             </Animatable.Text>

//             <FloatingLabelInput label="Vendor Name" value={vendorName} onChangeText={setVendorName} />
//             <FloatingLabelInput label="Vendor Email" value={vendorEmail} onChangeText={setVendorEmail} />
//             <FloatingLabelInput label="Shop Name" value={shopName} onChangeText={setShopName} />
//             {/* <FloatingLabelInput label="Shop Mobile Number" value={MobileNumber} onChangeText={setMobileNumber} /> */}
//             <FloatingLabelInput
//     label="Shop Mobile Number"
//     value={mobileNumber}
//     onChangeText={(text) => {
//         const cleaned = text.replace(/[^0-9]/g, '');
//         setMobileNumber(cleaned);
//     }}
//     keyboardType="phone-pad" 
//     maxLength={10} 
// />

//             <FloatingLabelInput label="Address" value={address} onChangeText={setAddress} multiline />
//             <FloatingLabelInput label="Shop GSTIN Number" value={gstin} onChangeText={setGstin} />

//             <View style={styles.buttonRow}>
//                 <TouchableOpacity style={[styles.backButton, { opacity: 0.5 }]} disabled={true}>
//                     <Text style={styles.backText}>Back</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                     style={styles.nextButton}
//                     onPress={handleNext}
//                 >
//                     <Text style={styles.nextText}>Next</Text>
//                 </TouchableOpacity>
//             </View>
//         </ScrollView>
//     );
// };

// export default BusinessKYC;

// const styles = StyleSheet.create({
//     container: { flex: 1, backgroundColor: "#f6f4f3", padding: 20, },
//     logo: { width: 160, height: 80, alignSelf: 'center', marginBottom: 8 },
//     title: { fontSize: 18, fontWeight: '600', color: '#11437E', textAlign: 'center', marginBottom: 20 },
//     sectionTitle: { fontSize: 17, marginBottom: 15 },
//     inputContainer: { borderWidth: 1, borderColor: "#b4b4b4ff", borderRadius: 8, paddingHorizontal: 10, paddingTop: 14, marginVertical: 9, height: 55, justifyContent: "center" },
//     input: { fontSize: 16, color: "#000", padding: 0, margin: 0 },
//     buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, },
//     backButton: { backgroundColor: ColorPath.white, flex: 0.48, paddingVertical: 14, borderRadius: 50},
//     nextButton: { backgroundColor: ColorPath.purple, flex: 0.48, paddingVertical: 14, borderRadius: 50 },
//     backText: { color: '#aaa', fontWeight: '500', textAlign: 'center' },
//     nextText: { color: '#fff', fontWeight: '500', textAlign: 'center' },
//     alertContainer: {
//         position: 'absolute',
//         width: width - 40,
//         left: 20,
//         backgroundColor: ColorPath.purple,
//         padding: 12,
//         borderRadius: 8,
//         zIndex: 1000,
//         elevation: 5,
//     },
//     alertText: {
//         color: '#fff',
//         fontWeight: '500',
//         textAlign: 'center',
//     },
// });



// // BusinessKYC.js
// import { useNavigation, useRoute } from '@react-navigation/native';
// import React, { useState, useEffect } from 'react';
// import {
//     View,
//     Text,
//     StyleSheet,
//     TouchableOpacity,
//     Image,
//     ScrollView,
//     Animated,
//     TextInput,
//     Alert,
// } from 'react-native';
// import * as Animatable from 'react-native-animatable';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import ColorPath from '../../constant/ColorPath';

// // 🔹 Floating Label Input Component
// const FloatingLabelInput = ({ label, value, onChangeText, secureTextEntry, multiline }) => {
//     const [isFocused, setIsFocused] = useState(false);
//     const animatedIsFocused = new Animated.Value(value === "" ? 0 : 1);

//     useEffect(() => {
//         Animated.timing(animatedIsFocused, {
//             toValue: isFocused || value !== "" ? 1 : 0,
//             duration: 180,
//             useNativeDriver: false,
//         }).start();
//     }, [isFocused, value]);

//     const labelStyle = {
//         position: "absolute",
//         left: 12,
//         top: animatedIsFocused.interpolate({
//             inputRange: [0, 1],
//             outputRange: [14, -8],
//         }),
//         fontSize: animatedIsFocused.interpolate({
//             inputRange: [0, 1],
//             outputRange: [15, 12],
//         }),
//         backgroundColor: "#f6f4f3",
//         paddingHorizontal: 4,
//         color: animatedIsFocused.interpolate({
//             inputRange: [0, 1],
//             outputRange: ["#7e7e7eff", "#464646ff"],
//         }),
//     };

//     return (
//         <View style={[styles.inputContainer, multiline && { height: 100 }]}>
//             <Animated.Text style={labelStyle}>{label}</Animated.Text>
//             <TextInput
//                 style={[styles.input, multiline && { height: 90, textAlignVertical: "top" }]}
//                 value={value}
//                 onChangeText={onChangeText}
//                 onFocus={() => setIsFocused(true)}
//                 onBlur={() => setIsFocused(false)}
//                 secureTextEntry={secureTextEntry}
//                 multiline={multiline}
//             />
//         </View>
//     );
// };

// const BusinessKYC = () => {
//     const navigation = useNavigation();
//     const route = useRoute();
//     const { phoneNumber } = route.params || {}; // Mobile number received from OTP screen

//     console.log("phone number", phoneNumber);

//     const [vendorName, setVendorName] = useState('');
//     const [vendorEmail, setVendorEmail] = useState('');
//     const [shopName, setShopName] = useState('');
//     const [MobileNumber, setMobileNumber] = useState('');
//     const [address, setAddress] = useState('');
//     const [gstin, setGstin] = useState('');

//     // Example: check token on mount
//     useEffect(() => {
//         const init = async () => {
//             try {
//                 const token = await AsyncStorage.getItem('authToken');
//                 console.log("Token:", token);
//                 if (!token) {
//                     navigation.replace('Login');
//                 }
//             } catch (err) {
//                 console.log("AsyncStorage Error:", err);
//             }
//         };
//         init();
//         console.log('Received Mobile Number:', phoneNumber);
//     }, []);

//     const handleNext = () => {
//         // Pass all fields to VendorBankDetails
//         navigation.navigate('VendorBankDetails', {
//             phoneNumber,
//             vendorName,
//             vendorEmail,
//             shopName,
//             MobileNumber,
//             address,
//             gstin
//         });
//     };

//     return (
//         <ScrollView style={styles.container}>
//             {/* Logo */}
//             <Image
//                 source={require('../../assets/images-marchent/payaaramse.jpg')}
//                 style={styles.logo}
//                 resizeMode="contain"
//             />

//             {/* Title */}
//             <Text style={styles.title}>BUSINESS KYC</Text>

//             {/* Vendor Details */}
//             <Animatable.Text animation="fadeInLeft" style={styles.sectionTitle}>
//                 Vendor Details
//             </Animatable.Text>

//             {/* Floating Inputs */}
//             <FloatingLabelInput label="Vendor Name" value={vendorName} onChangeText={setVendorName} />
//             <FloatingLabelInput label="Vendor Email" value={vendorEmail} onChangeText={setVendorEmail} />
//             <FloatingLabelInput label="Shop Name" value={shopName} onChangeText={setShopName} />
//             <FloatingLabelInput label="Shop Mobile Number" value={MobileNumber} onChangeText={setMobileNumber} />
//             <FloatingLabelInput label="Address" value={address} onChangeText={setAddress} multiline />
//             <FloatingLabelInput label="Shop GSTIN Number" value={gstin} onChangeText={setGstin} />

//             {/* Buttons */}
//             <View style={styles.buttonRow}>
//                 {/* Back button disabled */}
//                 <TouchableOpacity style={[styles.backButton, { opacity: 0.5 }]} disabled={true}>
//                     <Text style={styles.backText}>Back</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                     style={styles.nextButton}
//                     onPress={handleNext}
//                 >
//                     <Text style={styles.nextText}>Next</Text>
//                 </TouchableOpacity>
//             </View>
//         </ScrollView>
//     );
// };

// export default BusinessKYC;

// const styles = StyleSheet.create({
//     container: { flex: 1, backgroundColor: "#f6f4f3", padding: 20 },
//     logo: { width: 160, height: 80, alignSelf: 'center', marginBottom: 8 },
//     title: { fontSize: 18, fontWeight: '600', color: '#11437E', textAlign: 'center', marginBottom: 20 },
//     sectionTitle: { fontSize: 17, marginBottom: 15 },
//     inputContainer: { borderWidth: 1, borderColor: "#b4b4b4ff", borderRadius: 8, paddingHorizontal: 10, paddingTop: 14, marginVertical: 9, height: 55, justifyContent: "center" },
//     input: { fontSize: 16, color: "#000", padding: 0, margin: 0 },
//     buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
//     backButton: { backgroundColor: ColorPath.white, flex: 0.48, paddingVertical: 14, borderRadius: 50 },
//     nextButton: { backgroundColor: ColorPath.purple, flex: 0.48, paddingVertical: 14, borderRadius: 50 },
//     backText: { color: '#aaa', fontWeight: '500', textAlign: 'center' },
//     nextText: { color: '#fff', fontWeight: '500', textAlign: 'center' },
// });
