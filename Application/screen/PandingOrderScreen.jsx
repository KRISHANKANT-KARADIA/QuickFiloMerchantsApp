import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  Alert, Image
} from 'react-native';
import axios from 'axios';
import ColorPath from '../constant/ColorPath';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import * as Animatable from 'react-native-animatable';
import Loader from './Loader';
import Toast from 'react-native-toast-message';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient';

const PandingOrderScreen = ({ route }) => {
  const { orderId } = route.params;
  console.log("order data", orderId);
  const navigation = useNavigation();

  const [guarantorMobile, setGuarantorMobile] = useState('');
  const [guarantorName, setGuarantorName] = useState('');
  const [downPayment, setDownPayment] = useState('');
  const [billAmount, setBillAmount] = useState('');
  const [loanAmount, setLoanAmount] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);

  const [companyName, setCompanyName] = useState('');
  const [businessMobile, setBusinessMobile] = useState('');
  // const [companyAddress, setCompanyAddress] = useState('');
  // const [customerAddress, setCustomerAddress] = useState('');

  const [DescriptionCustomer, setDescriptionCustomer] = useState('');
  const [DescriptionBusinessName, setDescriptionBusinessName] = useState('');
  const [DescriptionAddress, setDescriptionAddress] = useState('');

  const [loading, setLoading] = useState(false);
  const [selectedImages, setSelectedImages] = useState({});
  const documents = [
    { title: 'Bill Image', icon: require('../assets/img/product.png') },
    { title: 'Product Image', icon: require('../assets/img/product.png') },
    { title: 'Customer With Bill', icon: require('../assets/img/product.png') },
    { title: 'Customer Vendor With Bill', icon: require('../assets/img/product.png') },
    { title: 'Guarantor Aadhar Card', icon: require('../assets/img/product.png') },
    { title: 'Guarantor With Customer', icon: require('../assets/img/product.png') },
    { title: 'Other 1', icon: require('../assets/img/product.png') },
    { title: 'Other 2', icon: require('../assets/img/product.png') },
    { title: 'Other 3', icon: require('../assets/img/product.png') },
  ];

  const requiredDocs = {
    1: "bill_image",
    2: "product_image",
    3: "customer_with_bill",
    4: "customer_vendor_with_bill",
    5: "gurantor_aadhar_card",
    6: "gurantor_with_customer",
  };


  const validateForm = () => {
    if (!guarantorName.trim()) return "Guarantor name is required";
    if (!guarantorMobile.trim() || guarantorMobile.length !== 10)
      return "Valid guarantor mobile is required";
    if (!billAmount.trim()) return "Bill amount is required";
    if (!downPayment.trim()) return "Down payment is required";
    if (!loanAmount.trim()) return "Loan amount is required";
    if (!companyName.trim()) return "Business name is required";
    if (!businessMobile.trim() || businessMobile.length !== 10)
      return "Valid business mobile number is required";
    if (!DescriptionAddress.trim()) return "Business address is required";
    if (!DescriptionCustomer.trim()) return "Customer address is required";
    if (!DescriptionBusinessName.trim()) return "Product description is required";

    // Validate required images
    for (let key in requiredDocs) {
      if (!selectedImages[key]) {
        return `Please upload ${documents[key].title}`;
      }
    }
    return null; // no errors
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const token = await AsyncStorage.getItem("authToken");
      if (!token) {
        Alert.alert("Error", "Authentication token not found");
        setLoading(false);
        return;
      }

      // 🔍 Validate form
      const error = validateForm();
      if (error) {
        Toast.show({
          type: "error",
          text1: "Validation Error! " + error,
          position: "bottom",
        });
        setLoading(false);
        return;
      }

      // 🧩 Create FormData
      const formData = new FormData();

      // Append text fields
      formData.append("orderid", orderId.trim());
      formData.append("gurantorname", guarantorName);
      formData.append("gurantornumber", guarantorMobile);
      formData.append("billamount", billAmount);
      formData.append("dpamount", downPayment);
      formData.append("loanamount", loanAmount);
      formData.append("business_name", companyName);
      formData.append("business_mobile_number", businessMobile);
      formData.append("business_address", DescriptionAddress);
      formData.append("customer_address", DescriptionCustomer);
      formData.append("product_description", DescriptionBusinessName);

      // Required images mapping
      const requiredDocs = {
        0: "bill_image",
        1: "product_image",
        2: "customer_with_bill",
        3: "customer_vendor_with_bill",
        4: "gurantor_aadhar_card",
        5: "gurantor_with_customer",
        6: "other1",
        7: "other2",
        8: "other3",
      };

      // Append images
      Object.entries(selectedImages).forEach(([key, uri]) => {
        const fieldName = requiredDocs[key];
        const name = uri.split("/").pop();
        const type = "image/jpeg"; // you can detect mime type also
        formData.append(fieldName, {
          uri,
          type,
          name,
        });
      });

      // 🧠 Debug
      console.log("🚀 Sending FormData with images:", formData);

      // 📨 Send request
      const response = await axios.post(
        "https://api.pamit.in/api/v1/vendor/save-offline-order",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("✅ Response:", response.data);

      if (response.data?.success) {
        Alert.alert(
          "Success",
          response.data.message || "Order saved successfully!",
          [{ text: "OK", onPress: () => navigation.navigate("OrderDashboard") }]
        );
      } else {
        Alert.alert("Error", response.data?.message || "Failed to save order");
      }
    } catch (error) {
      console.log("❌ Save order error:", error);
      Alert.alert("Error", "Something went wrong while saving order");
    } finally {
      setLoading(false);
    }
  };


  const pickImage = (index) => {
    Alert.alert(
      "Upload Document",
      "Choose an option",
      [
        {
          text: "Camera",
          onPress: () => {
            launchCamera({ mediaType: 'photo', quality: 1 }, (response) => {
              if (!response.didCancel && !response.errorCode) {
                const uri = response.assets[0].uri;
                setSelectedImages((prev) => ({ ...prev, [index]: uri }));
              }
            });
          }
        },
        {
          text: "Gallery",
          onPress: () => {
            launchImageLibrary({ mediaType: 'photo', quality: 1 }, (response) => {
              if (!response.didCancel && !response.errorCode) {
                const uri = response.assets[0].uri;
                setSelectedImages((prev) => ({ ...prev, [index]: uri }));
              }
            });
          }
        },
        { text: "Cancel", style: "cancel" }
      ]
    );
  };



  // const handleSendOtp = () => {
  // setIsOtpSent(true);
  // setIsOtpVerified(false);

  const handleSendOtp = async () => {
    if (guarantorMobile.length !== 10) {
      // Alert.alert("Invalid Number", "Please enter a valid 10-digit mobile number");
      // return;

      Toast.show({
        type: 'error',
        text1: 'Invalid Number", "Please enter a valid 10-digit mobile number',
        position: 'bottom',
      });
      return;
    }
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem("authToken");

      const response = await axios.post(
        "https://api.pamit.in/api/v1/vendor/guarantor/sent-otp",
        { guarantor_number: guarantorMobile },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );

      console.log("response.data", response.data);

      if (response.data?.status == true) {
        setIsOtpSent(true);
        setIsOtpVerified(false);
        // Toast.show({
        //   type: 'success',
        //   text1: response.data.message || 'OTP sent successfully',
        //   position: 'bottom',
        // });
        Alert.alert('Success', response.data.message || 'OTP sent successfully');

      } else {
        // Handle false status and show the message from API
        setIsOtpSent(false);
        setIsOtpVerified(false);
        console.log("dattatatta", response.data?.message)
        Alert.alert('Error', response.data?.message || 'Guarantor Number already');
      }

    } catch (error) {
      console.log("Send OTP error:", error.message);
      Toast.show({
        type: 'error',
        text1: 'Something went wrong while sending OTP',
        position: 'bottom',
      });
    } finally {
      setLoading(false); // hide loader
    }

  };




  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      Alert.alert("Invalid OTP", "Please enter a valid 6-digit OTP");
      return;
    }

    try {
      setLoading(true);
      const token = await AsyncStorage.getItem("authToken");

      const response = await axios.post(
        "https://api.pamit.in/api/v1/vendor/guarantor/verify-otp",
        {
          guarantor_number: guarantorMobile,
          otp: otp
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );

      if (response.data?.status) {
        setIsOtpVerified(true);
        setIsOtpSent(false);
        Alert.alert("Success", response.data.message || "OTP verified successfully");
      } else {
        Alert.alert("Error", response.data.message || "Invalid OTP");
      }
    } catch (error) {
      console.log("Verify OTP error:", error.message);
      Alert.alert("Error", "Something went wrong while verifying OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
    >
      <View style={styles.headerContainer}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Image
            source={require('../assets/img/back-arrow.png')}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          Pending Order Details
        </Text>
        <View style={styles.rightPlaceholder} />
      </View>
      <ScrollView contentContainerStyle={styles.container}>


        {/* Guarantor Details */}

        <View>
          {/* Business Details */}
          <Text style={[styles.sectionTitle]}>
            Guarantor Details
          </Text>


          <View style={styles.card}>
            <Text style={styles.label}>Guarantor Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Guarantor Name"
              value={guarantorName}
              onChangeText={setGuarantorName}
              placeholderTextColor="gray"
            />
          </View>

          {/* Agar OTP send nahi hua aur verify bhi nahi hua */}
          {!isOtpSent && !isOtpVerified && (
            <>
              <View style={styles.card}>
                <Text style={styles.label}>Mobile Number</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter Guarantor Mobile Number"
                  value={guarantorMobile}
                  onChangeText={setGuarantorMobile}
                  placeholderTextColor="gray"
                  keyboardType="phone-pad"
                  maxLength={10}
                />
              </View>

              {guarantorMobile.length === 10 && (
                <TouchableOpacity
                  style={[styles.button, { marginTop: 20 }]}
                  onPress={handleSendOtp}
                >
                  <LinearGradient
                    colors={['#07C0F6', '#90F5B9', '#CBF6A7']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[StyleSheet.absoluteFillObject, { borderRadius: 90 }]}
                  />
                  <Text style={styles.buttonText}>Send OTP</Text>
                </TouchableOpacity>
              )}
            </>
          )}

          {/* Agar OTP send ho gaya lekin abhi verify nahi hua */}
          {isOtpSent && !isOtpVerified && (
            <>
              <View style={styles.card}>
                <Text style={styles.label}>OTP</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter OTP"
                  value={otp}
                  onChangeText={setOtp}
                  placeholderTextColor="gray"
                  keyboardType="numeric"
                  maxLength={6}
                />
              </View>

              <View style={{ flexDirection: "row", justifyContent: 'center', alignItems: "center", gap: 10 }}>
                <TouchableOpacity
                  style={[styles.button, { marginTop: 20, width: '48%' }]}
                  onPress={handleVerifyOtp}
                >
                  <LinearGradient
                    colors={['#07C0F6', '#90F5B9', '#CBF6A7']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[StyleSheet.absoluteFillObject, { borderRadius: 90 }]}
                  />
                  <Text style={styles.buttonText}>Verify OTP</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.button,
                    { marginTop: 20, backgroundColor: '#999', width: '48%' }
                  ]}
                  onPress={handleSendOtp}
                >
                  <Text style={styles.buttonText}>Resend OTP</Text>
                </TouchableOpacity>
              </View>
            </>
          )}

          {/* Agar OTP verify ho gaya to dobara Mobile Input show hoga */}
          {isOtpVerified && (
            <View style={styles.card}>
              <Text style={styles.label}>Mobile Number</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter Guarantor Mobile Number"
                value={guarantorMobile}
                onChangeText={setGuarantorMobile}
                placeholderTextColor="gray"
                keyboardType="phone-pad"
                maxLength={10}
              />
            </View>
          )}
        </View>

        <View>
          {/* Loan Details */}
          <Text style={[styles.sectionTitle, { marginTop: 40 }]}>
            Loan Details
          </Text>

          <View style={styles.card}>
            <Text style={styles.label}>Down Payment Amount</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Down Payment Amount"
              value={downPayment}
              onChangeText={(text) => {
                // Sirf digits aur max 5 digit
                const cleaned = text.replace(/[^0-9]/g, '').slice(0, 5);
                setDownPayment(cleaned);
              }}
              // onEndEditing={() => {
              //   if (downPayment.length > 0 && downPayment.length < 3) {
              //     Alert.alert("Invalid Amount", "Down Payment must be at least 3 digits (min 100)");
              //     setDownPayment(""); 
              //   }
              // }}
              placeholderTextColor="gray"
              keyboardType="numeric"
              maxLength={5}
            />
          </View>


          <View style={styles.card}>
            <Text style={styles.label}>Bill Amount</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Bill Amount"
              value={billAmount}
              onChangeText={(text) => {
                // Sirf digits aur max 5 digit
                const cleaned = text.replace(/[^0-9]/g, '').slice(0, 5);
                setBillAmount(cleaned);
              }}
              placeholderTextColor="gray"
              keyboardType="numeric"
              maxLength={5}
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Loan Amount</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Loan Amount"
              value={loanAmount}
              onChangeText={(text) => {
                // Sirf digits allow kare aur max 5 digit
                const cleaned = text.replace(/[^0-9]/g, '').slice(0, 5);
                setLoanAmount(cleaned);
              }}
              placeholderTextColor="gray"
              keyboardType="numeric"
              maxLength={5} // extra safeguard
            />
          </View>

        </View>


        <View>
          {/* Business Details */}
          <Text style={[styles.sectionTitle, { marginTop: 40 }]}>
            Business Details
          </Text>

          <View style={styles.card}>
            <Text style={styles.label}>Company / Business Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Company Name / Business Name"
              value={companyName}
              onChangeText={setCompanyName}
              placeholderTextColor="gray"
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Mobile / Business Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Mobile Number / Business Mobile"
              value={businessMobile}
              onChangeText={setBusinessMobile}
              placeholderTextColor="gray"
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>



          <View style={[styles.card]}>
            <Text style={styles.label}>Company / Business Address </Text>
            <TextInput
              style={[styles.input, { textAlignVertical: 'top' }]}
              placeholder="Enter Company Address / Business Address"
              placeholderTextColor="#666"
              value={DescriptionAddress}
              onChangeText={setDescriptionAddress}
              multiline
              numberOfLines={4}
            />
          </View>

          <View style={[styles.card]}>
            <Text style={styles.label}>Customer Address </Text>
            <TextInput
              style={[styles.input, { textAlignVertical: 'top' }]}
              placeholder="Enter Customer Address"
              placeholderTextColor="#666"
              value={DescriptionCustomer}
              onChangeText={setDescriptionCustomer}
              multiline
              numberOfLines={4}
            />
          </View>
        </View>


        <View>
          {/* Business Details */}
          <Text style={[styles.sectionTitle, { marginTop: 40 }]}>
            Product Description
          </Text>

          <View style={[styles.card]}>
            <Text style={styles.label}>Product Description</Text>
            <TextInput
              style={[styles.input, { textAlignVertical: 'top' }]}
              placeholder="Enter Product Details / Description"
              placeholderTextColor="#666"
              value={DescriptionBusinessName}
              onChangeText={setDescriptionBusinessName}
              multiline
              numberOfLines={4}
            />
          </View>


          {/* Section Title */}
          <Text style={[styles.sectionTitle, { marginTop: 40 }]}>
            Product Images
          </Text>

          {/* Document Grid */}
          <View style={styles.gridd}>
            {documents.map((doc, index) => (
              <TouchableOpacity
                key={index}
                style={styles.cardd}
                onPress={() => pickImage(index)}
              >
                <Animatable.Image
                  source={
                    selectedImages[index]
                      ? { uri: selectedImages[index] }
                      : doc.icon
                  }
                  style={
                    selectedImages[index]
                      ? styles.fullImage
                      : styles.icon
                  }
                  resizeMode={selectedImages[index] ? "cover" : "contain"}
                />
                {/* ✅ Title hamesha niche show hoga */}
                <Text style={styles.cardText}>{doc.title}</Text>
              </TouchableOpacity>
            ))}
          </View>

        </View>

        {/* <TouchableOpacity style={styles.button} onPress={handleSubmit}>
  <Text style={styles.buttonText}>Save Details</Text>
</TouchableOpacity> */}

        {/* ✅ Save Details Button Section */}
        <View style={{ marginTop: 30, marginBottom: 0 }}>
          {isOtpVerified ? (
            <Animatable.View animation="fadeInUp" duration={600}>
              <TouchableOpacity
                style={[styles.button, { backgroundColor: ColorPath.greent }]}
                onPress={handleSubmit}
              >
                <LinearGradient
                  colors={['#07C0F6', '#90F5B9', '#CBF6A7']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[StyleSheet.absoluteFillObject, { borderRadius: 90 }]}
                />
                <Text style={styles.buttonText}>Save Details</Text>
              </TouchableOpacity>
            </Animatable.View>
          ) : (
            <TouchableOpacity
              style={[styles.button, { backgroundColor: "#999" }]}
              onPress={() =>
                Alert.alert("Verification Required", "Please verify guarantor OTP first!")
              }
              disabled={true}
            >
              <Text style={styles.buttonText}>Guarantor Number Verification Pending</Text>
            </TouchableOpacity>
          )}
        </View>

      </ScrollView>
      <Loader visible={loading} />
    </KeyboardAvoidingView>
  );
};

export default PandingOrderScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 70
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginTop: 10,
    marginBottom: 5,
    fontFamily: 'DM Sans Regular'
  },
  card: {
    backgroundColor: '#F4F0EF',
    borderRadius: 5,
    padding: 12,
    marginTop: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    fontFamily: "DM Sans Regular",

  },
  label: {
    marginBottom: 6,
    color: '#000',
    fontSize: 15,
    fontFamily: 'DM Sans Regular'
  },
  input: {
    fontSize: 14,
    color: '#000',
    paddingVertical: 4,
    fontFamily: 'DM Sans Regular'
  },
  button: {
    marginTop: 30,
    // backgroundColor: ColorPath.purple,
    paddingVertical: 15,
    borderRadius: 40,
    alignItems: 'center'
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'DM Sans Regular'
  },

  gridd: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  cardd: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: 15,
    elevation: 4,
    overflow: "hidden",
  },
  icon: {
    width: 70,
    height: 70,
    marginBottom: 9,
    borderRadius: 5,
  },
  fullImage: {
    width: "100%",
    height: 200,
    borderRadius: 8,
    marginBottom: 9,
    objectFit: "contain"
  },
  cardText: {
    fontSize: 13,
    fontWeight: "500",
    textAlign: 'center',
    fontFamily: 'DM Sans Regular',
    color: "#333",
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 30, paddingBottom: 20,
    backgroundColor: '#fff',

  },
  backButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  backIcon: { width: 24, height: 24, marginLeft: 20 },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '600', color: '#171515ff' },
  rightPlaceholder: { width: 40 },
  headerText: { fontSize: 16, fontWeight: 'bold', marginBottom: 20, color: '#000', marginHorizontal: 15, marginTop: 10 },
});
