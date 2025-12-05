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
    Alert,Image,ActivityIndicator
} from 'react-native';
import axios from 'axios';
import ColorPath from '../constant/ColorPath';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import * as Animatable from 'react-native-animatable';
import Loader from './Loader';
import Toast from 'react-native-toast-message';
import AsyncStorage from '@react-native-async-storage/async-storage';

const placeholderImage = require('../assets/images-marchent/sos.png'); // Local fallback image

const DocumentVerificationScreen = ({ route }) => {
  const { orderId } = route.params;
    const navigation = useNavigation();
  const [orderDocs, setOrderDocs] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageLoading, setImageLoading] = useState({});

console.log("orderId____________-",orderId);

  useEffect(() => {
    const fetchOrderDetails = async () => {
      try {
        const token = await AsyncStorage.getItem('authToken');
        console.log("token",token);
        if (!token) {
          Alert.alert('Error', 'Auth token not found');
          setLoading(false);
          return;
        }

        const response = await axios.get(
          `https://api.pamit.in/api/v1/vendor/offline-order/${orderId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (response.data?.status === 1 && response.data?.data) {
          const data = response.data.data;
          setOrderDocs(data);

          console.log("DATA",data);
          // Prefetch all images for faster loading
          const urls = [
            data.bill_image_url,
            data.product_image_url,
            data.customer_with_bill_url,
            data.customer_vendor_with_bill_url,
            data.gurantor_aadhar_card_url,
            data.gurantor_with_customer_url,
            data.other1_url,
            data.other2_url,
            data.other3_url,
          ];
          urls.forEach((url) => {
            if (url) Image.prefetch(url);
          });
        } else {
          Alert.alert('Info', 'No documents found for this order');
        }
      } catch (error) {
        console.log('Error fetching order details:', error.message);
        Alert.alert('Error', 'Failed to fetch order details');
      } finally {
        setLoading(false);
      }
    };

    fetchOrderDetails();
  }, [orderId]);

  // Prepare images with titles
  const images = orderDocs
    ? [
        { title: 'Bill Image', uri: orderDocs.bill_image_url },
        { title: 'Product Image', uri: orderDocs.product_image_url },
        { title: 'Customer With Bill', uri: orderDocs.customer_with_bill_url },
        { title: 'Customer Vendor With Bill', uri: orderDocs.customer_vendor_with_bill_url },
        { title: 'Guarantor Aadhar Card', uri: orderDocs.gurantor_aadhar_card_url },
        { title: 'Guarantor With Customer', uri: orderDocs.gurantor_with_customer_url },
        { title: 'Other 1', uri: orderDocs.other1_url },
        { title: 'Other 2', uri: orderDocs.other2_url },
        { title: 'Other 3', uri: orderDocs.other3_url },
      ]
    : [];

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
           Call Verified Order Document
          </Text>
          <View style={styles.rightPlaceholder} />
        </View>
    
    <ScrollView contentContainerStyle={styles.container}>
      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={ColorPath.primary} />
        </View>
      ) : orderDocs ? (
        <>
          <Text style={styles.heading}>Order Documents</Text>
          {images.map((img, index) => (
            <View key={index} style={styles.card}>
              <Text style={styles.label}>{img.title}</Text>
              <View style={styles.imageWrapper}>
                {imageLoading[index] && (
                  <ActivityIndicator
                    style={StyleSheet.absoluteFill}
                    size="small"
                    color={ColorPath.primary}
                  />
                )}
                <Image
                  source={img.uri ? { uri: img.uri } : placeholderImage}
                  style={styles.image}
                  resizeMode="contain"
                  onLoadStart={() =>
                    setImageLoading((prev) => ({ ...prev, [index]: true }))
                  }
                  onLoadEnd={() =>
                    setImageLoading((prev) => ({ ...prev, [index]: false }))
                  }
                />
              </View>
            </View>
          ))}
        </>
      ) : (
        <View style={styles.loader}>
          <Text>No documents available</Text>
        </View>
      )}
    </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default DocumentVerificationScreen;

const styles = StyleSheet.create({
  container: { padding: 15, backgroundColor: '#f6f4f3', paddingBottom: 30 },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 50 },
  heading: { fontSize: 18, fontWeight: '600', marginBottom: 15 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    elevation: 3,
  },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 8 },
  imageWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 200,
    position: 'relative',
  },
  image: { width: '100%', height: 200, borderRadius: 8 },
    headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
     paddingTop:30,paddingBottom:20,
    backgroundColor: '#fff',
  
  },
  backButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center',marginLeft:20 },
  backIcon: { width: 24, height: 24 },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '600', color: '#171515ff' },
  rightPlaceholder: { width: 40 },
  headerText: { fontSize: 16, fontWeight: 'bold', marginBottom: 20, color: '#000', marginHorizontal: 15 ,marginTop:10},
});
