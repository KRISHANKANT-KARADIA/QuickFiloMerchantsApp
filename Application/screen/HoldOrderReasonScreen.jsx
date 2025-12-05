import React, { useState, useEffect } from 'react';
import { useNavigation ,useRoute} from '@react-navigation/native';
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
const HoldOrderReasonScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { ordernu,orderId, orderamount, rejectionreason } = route.params; 
  console.log("order id",ordernu);

  const [loading, setLoading] = useState(false);

  const handleUploadDetails = () => {
    navigation.navigate('HoldOrderScreen', { ordernu });
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={ColorPath.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
       <View style={styles.headerContainer}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Image
              source={require('../assets/img/back-arrow.png')}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>
            Hold Order Reason
          </Text>
          <View style={styles.rightPlaceholder} />
        </View>
      <View style={styles.card}>

        {/* First row: Order ID & Amount */}
        <View style={styles.rowBetween}>
          <Text style={styles.value}>Order ID : {orderId}</Text>
          <Text style={styles.value}>Amount : ₹ {orderamount}</Text>
        </View>

        {/* Rejection Reason */}
        <View style={styles.reasonBlock}>
          <Text style={styles.heading}>Rejection Reason</Text>
          <Text style={styles.value}>{rejectionreason}</Text>
        </View>
      </View>

      {/* Bottom Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.button} onPress={handleUploadDetails}>
          <Text style={styles.buttonText}>Upload Details</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HoldOrderReasonScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f4f3',paddingBottom:50 },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginLeft:10,marginRight:10,marginTop:20,
    shadowOffset: { width: 0, height: 2 },
    marginBottom: 20,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  reasonBlock: { marginTop: 0 },
  heading: { fontSize: 16, fontWeight: '600', color: '#444', marginBottom: 6 },
  value: { fontSize: 15, color: '#222', fontWeight: '500' },

  // Bottom button styles
  bottomContainer: {
    marginTop: 'auto', 
    marginLeft:10,
    marginRight:10,
    marginBottom:30,
  },
  button: {
    backgroundColor: '#4F3D56',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
    elevation: 2,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },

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
