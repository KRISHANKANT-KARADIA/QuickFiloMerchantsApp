// LoanDetails.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Alert,Image
} from 'react-native';
import axios from 'axios';
import ColorPath from '../constant/ColorPath';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useRoute } from '@react-navigation/native';

const LoanDetails = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { orderamout, tenure, orderId } = route.params;

  const [schedule, setSchedule] = useState([]);
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedOption, setSelectedOption] = useState('mobile'); // default selected radio

  useEffect(() => {
    fetchRepaymentSchedule();
  }, []);

  const fetchRepaymentSchedule = async () => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem('authToken');
      if (!token) {
        console.warn('No auth token found');
        setLoading(false);
        return;
      }

      console.log("token",token);
      const res = await axios.post(
        'https://api.pamit.in/api/v1/vendor/get/repayment/schedule/calculator',
        {
          principal_amount: orderamout,
          tenure: tenure,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.status === 1 && res.data.data) {
        setSchedule(res.data.data);
        setDetails(res.data);
      } else {
        Alert.alert('Error', res.data.message || 'Failed to fetch schedule');
      }
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Something went wrong while fetching schedule');
    } finally {
      setLoading(false);
    }
  };

  const handleGoBack = () => {
  if (navigation.canGoBack()) {
    navigation.goBack();
  } else {
    // fallback if needed
    navigation.reset({
      index: 0,
      routes: [{ name: 'OrderDashboard' }],
    });
  }
};



  const handleNext = () => {
    if (selectedOption === 'mobile') {
      navigation.navigate('IMEScreen', { orderamout,tenure,orderId });
    }
    else if (selectedOption === 'other') {
      navigation.navigate('PandingOrderScreen', { orderId });
    }
    else {
      navigation.navigate('PandingOrderScreen', { orderId });
    }
  };

 return (
  <SafeAreaView style={styles.container}>
     <View style={styles.headerContainer}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Image
              source={require('../assets/img/back-arrow.png')}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>
Loan Details          </Text>
          <View style={styles.rightPlaceholder} />
        </View>
      {/* <View style={styles.containedr}>

     
   <TouchableOpacity
        style={styles.backButton}
        onPress={handleGoBack}
        activeOpacity={0.7}
      >
        <Image
          source={require('../assets/img/back-arrow.png')} 
          style={styles.backIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <Text style={styles.title} numberOfLines={1}>
        Loan Details
      </Text>

      <View style={styles.rightPlaceholder} />
       </View> */}

    {loading ? (
      <View style={styles.loaderOverlay}>
        <ActivityIndicator size="large" color={ColorPath.purple} />
      </View>
    ) : (
      <View style={{ flex: 1 }}>
        {/* Scrollable Content */}
        <ScrollView contentContainerStyle={{ padding: 15, paddingBottom: 100 }}>
          {/* Schedule Table */}
          {schedule.length > 0 && (
            <View style={styles.table}>
              <View style={[styles.tableRow, styles.tableHeader]}>
                <Text style={[styles.cell, styles.flex1, styles.headerText]}>
                  S.No
                </Text>
                <Text style={[styles.cell, styles.flex2, styles.headerText]}>
                  EMI Amt
                </Text>
                <Text style={[styles.cell, styles.flex2, styles.headerText]}>
                  Due Date
                </Text>
              </View>

              {schedule.map((item, index) => (
                <View
                  key={index}
                  style={[
                    styles.tableRow,
                    { backgroundColor: index % 2 === 0 ? '#f9f9f9' : '#fff' },
                  ]}>
                  <Text style={[styles.cell, styles.flex1]}>
                    {item.installment_number}
                  </Text>
                  <Text style={[styles.cell, styles.flex2]}>
                    {item.installment_amount}
                  </Text>
                  <Text style={[styles.cell, styles.flex2]}>{item.due_date}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Price Details */}
          {details && (
            <View style={{ marginTop: 20 }}>
              <Text style={styles.priceTitle}>Price Details</Text>
              <View style={styles.priceCard}>
                <View style={styles.priceRow}>
                  <Text style={styles.priceText}>Principal Amount</Text>
                  <Text style={styles.priceValue}>₹ {details.principal_amount || orderamout}</Text>
                </View>
                <View style={styles.priceRow}>
                  <Text style={styles.priceText}>Total Interest</Text>
                  <Text style={styles.priceValue}>₹ {details.totalinterest || '—'}</Text>
                </View>
                <View style={styles.priceRow}>
                  <Text style={styles.priceText}>Processing Fee</Text>
                  <Text style={styles.priceValue}>₹ {details.pf || '—'}</Text>
                </View>
              </View>
            </View>
          )}

          {/* Radio Buttons */}
          <View style={styles.radioContainer}>
            <TouchableOpacity
              style={styles.radioButton}
              onPress={() => setSelectedOption('mobile')}>
              <View
                style={[
                  styles.radioCircle,
                  selectedOption === 'mobile' && { backgroundColor: ColorPath.purple },
                ]}
              />
              <Text style={styles.radioText}>Mobile</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.radioButton}
              onPress={() => setSelectedOption('other')}>
              <View
                style={[
                  styles.radioCircle,
                  selectedOption === 'other' && { backgroundColor: ColorPath.purple },
                ]}
              />
              <Text style={styles.radioText}>Other</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Next Button Fixed at Bottom */}
        <View style={styles.nextBtnContainer}>
          <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
            <Text style={styles.nextText}>Next</Text>
          </TouchableOpacity>
        </View>
      </View>
    )}
  </SafeAreaView>
);

};

export default LoanDetails;

const styles = StyleSheet.create({
 

  container: { flex: 1, backgroundColor: '#f6f4f3' },
  header: { padding: 15, backgroundColor: ColorPath.purple },
  headerText: { fontSize: 15, fontWeight: 'bold', color: '#fff' },
  table: { borderWidth: 1, borderColor: '#999', borderRadius: 6 },
  tableRow: { flexDirection: 'row' },
  tableHeader: { backgroundColor: ColorPath.purple },
  cell: { padding: 12, borderRightWidth: 1, borderBottomWidth: 1, borderColor: '#999', textAlign: 'center', fontWeight: '500' },
  flex1: { flex: 1 },
  flex2: { flex: 2 },
  priceTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10, color: '#000' },
  priceCard: { backgroundColor: '#f6f4f3', padding: 12, borderRadius: 8, elevation: 2, marginBottom: 30 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, alignItems: 'center' },
  priceText: { fontSize: 14, color: '#444', flex: 1 },
  priceValue: { fontSize: 14, fontWeight: 'bold', color: '#000' },
  loaderOverlay: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.7)' },
  radioContainer: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 20 },
  radioButton: { flexDirection: 'row', alignItems: 'center' },
  radioCircle: { width: 20, height: 20, borderRadius: 10, borderWidth: 1, borderColor: '#999', marginRight: 8 },
  radioText: { fontSize: 16, color: '#000' },
  nextBtn: { backgroundColor: ColorPath.purple, paddingVertical: 12, borderRadius: 8, alignItems: 'center', marginBottom: 30 },
  nextBtnContainer: {
  position: 'absolute',
  bottom: 0,
  width: '100%',
  padding: 15,
  backgroundColor: '#fff',
  borderTopWidth: 1,
  borderTopColor: '#ddd',
},
 backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    width: 24,
    height: 24,
    marginTop:0
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',marginLeft:-40,
    color: '#171515ff',
  },
  rightPlaceholder: {
   
  },
   containedr: {
  flexDirection: 'row',
     alignItems: 'center',
     paddingTop: Platform.OS === 'ios' ? 50 : 10,
     paddingHorizontal: 15,
     paddingBottom:10,
     backgroundColor: '#fff',
  },

  nextText: { color: '#fff', fontSize: 16, fontWeight: '600' },

    headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop:30,paddingBottom:20,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
  
  },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '600', color: '#171515ff' },
  
});
