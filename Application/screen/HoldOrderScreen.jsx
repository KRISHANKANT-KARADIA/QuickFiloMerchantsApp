import React, { useState, useEffect } from 'react';
import { useNavigation ,CommonActions} from '@react-navigation/native';

import {
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    ScrollView,
    Alert,Image
} from 'react-native';
import axios from 'axios';
import ColorPath from '../constant/ColorPath';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import * as Animatable from 'react-native-animatable';
import Loader from './Loader';

const HoldOrderScreen = ({ route }) => {
    const { ordernu } = route.params;
    const navigation = useNavigation();
    console.log("order id",ordernu);

    const [guarantorMobile, setGuarantorMobile] = useState('');
    const [guarantorName, setGuarantorName] = useState('');
    const [downPayment, setDownPayment] = useState('');
    const [billAmount, setBillAmount] = useState('');
    const [loanAmount, setLoanAmount] = useState('');
    const [companyName, setCompanyName] = useState('');
    const [businessMobile, setBusinessMobile] = useState('');
    const [DescriptionCustomer, setDescriptionCustomer] = useState('');
    const [DescriptionBusinessName, setDescriptionBusinessName] = useState('');
    const [DescriptionAddress, setDescriptionAddress] = useState('');
    const [selectedImages, setSelectedImages] = useState({});
    const [loading, setLoading] = useState(false);

    const documents = [
        { title: 'Bill Image', icon: require('../assets/img/id-card.png') },
        { title: 'Product Image', icon: require('../assets/img/id-card.png') },
        { title: 'Customer With Bill', icon: require('../assets/img/notebook-tabs.png') },
        { title: 'Customer Vendor With Bill', icon: require('../assets/img/user-round-pen.png') },
        { title: 'Guarantor Aadhar Card', icon: require('../assets/img/store.png') },
        { title: 'Guarantor With Customer', icon: require('../assets/img/store.png') },
        { title: 'Other 1', icon: require('../assets/img/id-card.png') },
        { title: 'Other 2', icon: require('../assets/img/gst.jpg') },
        { title: 'Other 3', icon: require('../assets/img/landmark.png') },
    ];

    useEffect(() => {
        fetchOrderDetails();
    }, []);

    const fetchOrderDetails = async () => {
        setLoading(true);
        try {
            const token = await AsyncStorage.getItem("authToken");
            if (!token) return;

            const response = await axios.get(
                `https://api.pamit.in/api/v1/vendor/offline-order/${ordernu}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (response.data?.status === 1 && response.data?.data) {
                const data = response.data.data;

                setGuarantorName(data.gurantorname || "");
                setGuarantorMobile(data.gurantornumber || "");
                setBillAmount(data.billamount?.toString() || "");
                setDownPayment(data.dpamount?.toString() || "");
                setLoanAmount(data.loanamount?.toString() || "");
                setCompanyName(data.business_name || "");
                setBusinessMobile(data.business_mobile_number || "");
                setDescriptionAddress(data.business_address || "");
                setDescriptionCustomer(data.customer_address || "");
                setDescriptionBusinessName(data.product_description || "");

                setSelectedImages({
                    0: data.bill_image_url,
                    1: data.product_image_url,
                    2: data.customer_with_bill_url,
                    3: data.customer_vendor_with_bill_url,
                    4: data.gurantor_aadhar_card_url,
                    5: data.gurantor_with_customer_url,
                    6: data.other1_url,
                    7: data.other2_url,
                    8: data.other3_url,
                });
            }
        } catch (error) {
            console.log("Fetch order details error:", error.message);
        } finally {
            setLoading(false);
        }
    };

  

    const handleSubmit = async () => {
  setLoading(true);
  try {
    const token = await AsyncStorage.getItem("authToken");
    const formData = new FormData();

    formData.append("orderid", ordernu);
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

    Object.entries(selectedImages).forEach(([key, uri]) => {
      // Skip if uri is remote URL
      if (!uri || uri.startsWith('http')) return;

      const name = uri.split("/").pop();
      const type = "image/jpeg";
      let fieldName;
      if (key <= 5) {
        const fields = ["bill_image","product_image","customer_with_bill","customer_vendor_with_bill","gurantor_aadhar_card","gurantor_with_customer"];
        fieldName = fields[key];
      } else {
        fieldName = `other${Number(key) - 5}`;
      }
      formData.append(fieldName, { uri, type, name });
    });

    const response = await axios.post(
      "https://api.pamit.in/api/v1/vendor/update-offline-order",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data"
        }
      }
    );
    console.log("response.data",response.data);

  if (response.data?.success) {
    console.log("response.data","oioi");
       Alert.alert(
         "Success",
         response.data.message || "Order saved successfully!",
         [
           {
             text: "OK",
             onPress: () => navigation.navigate('OrderDashboard'),
           },
         ]
       );
     } 

else {
  Alert.alert("Error", response.data.message || "Failed to update order");
}


  } catch (error) {
    console.log("Update order error:", error.message);
    Alert.alert("Error", "Something went wrong while updating order");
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
                                setSelectedImages(prev => ({ ...prev, [index]: uri }));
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
                                setSelectedImages(prev => ({ ...prev, [index]: uri }));
                            }
                        });
                    }
                },
                { text: "Cancel", style: "cancel" }
            ]
        );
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
            Hold Order
          </Text>
          <View style={styles.rightPlaceholder} />
        </View>
            <ScrollView contentContainerStyle={styles.container}>
                {/* Guarantor Details */}
                <Text style={styles.sectionTitle}>Guarantor Details</Text>
                <View style={styles.card}>
                    <Text style={styles.label}>Guarantor Name</Text>
                    <TextInput style={styles.input} value={guarantorName} onChangeText={setGuarantorName} placeholder="Enter Guarantor Name" placeholderTextColor="gray" />
                </View>
                <View style={styles.card}>
                    <Text style={styles.label}>Mobile Number</Text>
                    <TextInput style={styles.input} value={guarantorMobile} onChangeText={setGuarantorMobile} placeholder="Enter Mobile Number" placeholderTextColor="gray" keyboardType="phone-pad" maxLength={10} />
                </View>

                {/* Loan Details */}
                <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Loan Details</Text>
                <View style={styles.card}>
                    <Text style={styles.label}>Down Payment Amount</Text>
                    <TextInput style={styles.input} value={downPayment} onChangeText={setDownPayment} placeholder="Enter Down Payment Amount" placeholderTextColor="gray" keyboardType="numeric" />
                </View>
                <View style={styles.card}>
                    <Text style={styles.label}>Bill Amount</Text>
                    <TextInput style={styles.input} value={billAmount} onChangeText={setBillAmount} placeholder="Enter Bill Amount" placeholderTextColor="gray" keyboardType="numeric" />
                </View>
                <View style={styles.card}>
                    <Text style={styles.label}>Loan Amount</Text>
                    <TextInput style={styles.input} value={loanAmount} onChangeText={setLoanAmount} placeholder="Enter Loan Amount" placeholderTextColor="gray" keyboardType="numeric" />
                </View>

                {/* Business Details */}
                <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Business Details</Text>
                <View style={styles.card}>
                    <Text style={styles.label}>Company / Business Name</Text>
                    <TextInput style={styles.input} value={companyName} onChangeText={setCompanyName} placeholder="Enter Company / Business Name" placeholderTextColor="gray" />
                </View>
                <View style={styles.card}>
                    <Text style={styles.label}>Business Mobile</Text>
                    <TextInput style={styles.input} value={businessMobile} onChangeText={setBusinessMobile} placeholder="Enter Mobile" placeholderTextColor="gray" keyboardType="phone-pad" />
                </View>
                <View style={styles.card}>
                    <Text style={styles.label}>Business Address</Text>
                    <TextInput style={[styles.input, { textAlignVertical: 'top' }]} value={DescriptionAddress} onChangeText={setDescriptionAddress} placeholder="Enter Business Address" placeholderTextColor="gray" multiline numberOfLines={4} />
                </View>
                <View style={styles.card}>
                    <Text style={styles.label}>Customer Address</Text>
                    <TextInput style={[styles.input, { textAlignVertical: 'top' }]} value={DescriptionCustomer} onChangeText={setDescriptionCustomer} placeholder="Enter Customer Address" placeholderTextColor="gray" multiline numberOfLines={4} />
                </View>

                {/* Product Description */}
                <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Product Description</Text>
                <View style={styles.card}>
                    <Text style={styles.label}>Product Description</Text>
                    <TextInput style={[styles.input, { textAlignVertical: 'top' }]} value={DescriptionBusinessName} onChangeText={setDescriptionBusinessName} placeholder="Enter Product Description" placeholderTextColor="gray" multiline numberOfLines={4} />
                </View>

                {/* Document Uploads */}
                <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Documents</Text>
                <View style={styles.gridd}>
                    {documents.map((doc, index) => (
                        <TouchableOpacity key={index} style={styles.cardd} onPress={() => pickImage(index)}>
                            <Animatable.Image
                                source={selectedImages[index] ? { uri: selectedImages[index] } : doc.icon}
                                style={selectedImages[index] ? styles.fullImage : styles.icon}
                                resizeMode={selectedImages[index] ? "cover" : "contain"}
                            />
                            <Text style={styles.cardText}>{doc.title}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                    <Text style={styles.buttonText}>Save Details</Text>
                </TouchableOpacity>
            </ScrollView>
            <Loader visible={loading} />
        </KeyboardAvoidingView>
    );
};

export default HoldOrderScreen;

const styles = StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: '#fff', paddingHorizontal: 20, paddingTop: 10, paddingBottom: 70 },
    sectionTitle: { fontSize: 16, fontWeight: '600', color: '#000', marginBottom: 5 },
    card: { backgroundColor: '#F4F0EF', borderRadius: 5, padding: 12, marginTop: 20 },
    label: { marginBottom: 6, color: '#000', fontSize: 15 },
    input: { fontSize: 14, color: '#000', paddingVertical: 4 },
    button: { marginTop: 30, backgroundColor: ColorPath.purple, paddingVertical: 15, borderRadius: 40, alignItems: 'center' },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
    gridd: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 20 },
    cardd: { width: '48%', backgroundColor: '#fff', borderRadius: 8, paddingVertical: 15, alignItems: 'center', marginBottom: 15 },
    icon: { width: 70, height: 70, marginBottom: 9, borderRadius: 5 },
    fullImage: { width: "100%", height: 200, borderRadius: 8, marginBottom: 9 },
    cardText: { fontSize: 13, fontWeight: "500", textAlign: 'center', color: "#333" },

      headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
     paddingTop:30,paddingBottom:20,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
  
  },
  backButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  backIcon: { width: 24, height: 24 },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '600', color: '#171515ff' },
  rightPlaceholder: { width: 40 },
  headerText: { fontSize: 16, fontWeight: 'bold', marginBottom: 20, color: '#000', marginHorizontal: 15 ,marginTop:10},
});
