// EmiCalculator.js
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  ActivityIndicator, Image
} from 'react-native';
import axios from 'axios';
import ColorPath from '../constant/ColorPath';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient';

const EmiCalculator = () => {
  const navigation = useNavigation();
  const [loanAmount, setLoanAmount] = useState('');
  const [loanTenure, setLoanTenure] = useState('');
  const [schedule, setSchedule] = useState([]);
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchRepaymentSchedule = async () => {
    if (!loanAmount || !loanTenure) {
      Alert.alert('Error', 'Please enter loan amount and tenure');
      return;
    }

    try {
      setLoading(true); // start loader
      const token = await AsyncStorage.getItem('authToken');
      if (!token) {
        console.warn('No auth token found');
        setLoading(false);
        return;
      }

      const res = await axios.post(
        'https://api.pamit.in/api/v1/vendor/get/repayment/schedule/calculator',
        {
          principal_amount: loanAmount,
          tenure: loanTenure,
        },
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : '',
          },
        }
      );

      console.log('data', res.data);
      setDetails(res.data); // store whole response
      if (res.data.status === 1 && res.data.data) {
        setSchedule(res.data.data);
      } else {
        Alert.alert('Error', res.data.message || 'Failed to fetch schedule');
      }
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Something went wrong while fetching schedule');
    } finally {
      setLoading(false); // stop loader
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
          EMI Calculator
        </Text>
        <View style={styles.rightPlaceholder} />
      </View>
      {/* Form */}
      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter Loan Amount"
          placeholderTextColor="#000"
          keyboardType="numeric"
          value={loanAmount}
          onChangeText={setLoanAmount}
        />
        <TextInput
          style={styles.input}
          placeholder="Enter Loan Tenure (In Months)"
          placeholderTextColor="#000"
          keyboardType="numeric"
          value={loanTenure}
          onChangeText={setLoanTenure}
        />

        <TouchableOpacity
          style={styles.submitBtn}
          onPress={fetchRepaymentSchedule}
          disabled={loading}>
          <LinearGradient
            colors={['#07C0F6', '#90F5B9', '#CBF6A7']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[StyleSheet.absoluteFillObject, { borderRadius: 20 }]}
          />
          {loading ? (
            <ActivityIndicator size="small" color="#fff" /> // 🔹 loader inside button
          ) : (
            <Text style={styles.submitText}>Submit</Text>
          )}

        </TouchableOpacity>
      </View>

      {/* Loader Overlay (optional) */}
      {loading && (
        <View style={styles.loaderOverlay}>
          <ActivityIndicator size="large" color={ColorPath.purple} />
        </View>
      )}

      {/* Table + Details */}
      {!loading && (schedule.length > 0 || details) && (
        <ScrollView style={{ flex: 1, marginTop: 20 }}>
          {schedule.length > 0 && (
            <View style={styles.table}>
              {/* Header */}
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

              {/* Data Rows */}
              {schedule.map((item, index) => (
                <View
                  key={index}
                  style={[
                    styles.tableRow,
                    {
                      backgroundColor: index % 2 === 0 ? '#f9f9f9' : '#fff',
                    },
                  ]}>
                  <Text style={[styles.cell, styles.flex1]}>
                    {item.installment_number}
                  </Text>
                  <Text style={[styles.cell, styles.flex2]}>
                    {item.installment_amount}
                  </Text>
                  <Text style={[styles.cell, styles.flex2]}>
                    {item.due_date}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {/* Price Details */}
          {details && (
            <View style={{ paddingHorizontal: 15 }}>
              <Text style={styles.priceTitle}>Price Details</Text>
              <View style={styles.priceCard}>
                <View style={styles.priceRow}>
                  <Text style={styles.priceText}>Principal Amount</Text>
                  <Text style={styles.priceValue}>
                    ₹ {details.principal_amount || loanAmount}
                  </Text>
                </View>

                <View style={styles.priceRow}>
                  <Text style={styles.priceText}>Total Interest</Text>
                  <Text style={styles.priceValue}>
                    ₹ {details.totalinterest || '—'}
                  </Text>
                </View>

                <View style={styles.priceRow}>
                  <Text style={styles.priceText}>Processing Fee</Text>
                  <Text style={styles.priceValue}>
                    ₹ {details.pf || '—'}
                  </Text>
                </View>
              </View>
            </View>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default EmiCalculator;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f4f3',
    paddingBottom: 20
  },
  formContainer: {
    padding: 20,
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 20,
    color: '#000',
  },
  submitBtn: {
    // backgroundColor: ColorPath.purple,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  submitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  table: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 6,
    marginHorizontal: 10,
  },
  tableRow: {
    flexDirection: 'row',
  },
  tableHeader: {
    backgroundColor: ColorPath.greentt,
    paddingBottom: 10,
  },
  cell: {
    padding: 12,
    // borderRightWidth: 1,
    // borderBottomWidth: 1,
    borderColor: '#999',
    textAlign: 'center',
    fontWeight: '500',
  },
  flex1: {
    flex: 1,
  },
  flex2: {
    flex: 2,
  },
  // headerText: {
  //   color: '#fff',
  //   fontWeight: '700',
  // },
  priceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 20,
    color: '#000',
  },
  priceCard: {
    backgroundColor: '#ffffffff',
    padding: 12,
    borderRadius: 8,
    elevation: 2,
    marginBottom: 50,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    alignItems: 'center',
  },
  priceText: {
    fontSize: 14,
    color: '#444',
    flex: 1,
  },
  priceValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
  },
  loaderOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.7)', // semi-transparent overlay
    zIndex: 10,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 30, paddingBottom: 20,
    paddingHorizontal: 15,
    backgroundColor: '#fff',

  },
  backButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  backIcon: { width: 24, height: 24 },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '600', color: '#171515ff' },
  rightPlaceholder: { width: 40 },
  headerText: { fontSize: 16, fontWeight: 'bold', color: '#ffffffff', marginHorizontal: 15, marginTop: 10, padding: 5 },
});
