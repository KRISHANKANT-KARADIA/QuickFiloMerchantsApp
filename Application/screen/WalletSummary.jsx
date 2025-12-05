import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Alert,Image
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import ColorPath from '../constant/ColorPath';

const WalletSummary = () => {
const navigation = useNavigation();
  const [selectedTab, setSelectedTab] = useState('All Transactions');
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
         const token = await AsyncStorage.getItem('authToken');
        // const token ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ZDIyYzA5YjdjMDBmM2ZlZjc3ZGE5ZiIsImlhdCI6MTc1OTIxODU2NiwiZXhwIjoxNzU5ODIzMzY2fQ.nsyWOBc3w9glqS_Ia9xbW9oxRjhz-C_Zwe3y7vzT5es"
        if (!token) {
          Alert.alert('Error', 'Auth token not found');
          setLoading(false);
          return;
        }

        const res = await axios.get(
          'https://api.pamit.in/api/v1/vendor/transactions',
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        console.log("res.data",res.data);
        if (res.data.success && res.data.transactions) {
          setTransactions(res.data.transactions);
        } else {
          Alert.alert('Info', 'No transactions found');
        }
      } catch (error) {
        console.error('Error fetching transactions:', error.message);
        Alert.alert('Error', 'Failed to fetch transactions');
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  // Filter transactions for Received Amount tab
  const filteredTransactions = transactions.filter(txn =>
    selectedTab === 'All Transactions'
      ? true
      : txn.transaction_type === 'Credit'
  );

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.label}>
          Txn Status:{' '}
          <Text style={item.transaction_type === 'Debit' ? styles.debit : styles.credit}>
            {item.transaction_type}
          </Text>
        </Text>
        <Text style={styles.label}>Order Id : {item.order?.order_number}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>
          Create Date : {new Date(item.createdAt).toLocaleDateString()}
        </Text>
        <Text style={styles.label}>Amount : ₹{item.amount}</Text>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={[styles.container, styles.loader]}>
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
                          All Transactions
                        </Text>
                        <View style={styles.rightPlaceholder} />
                      </View>
      {/* Top Card */}
      {/* <View style={styles.topCard_main}>
        <View style={styles.topCard}>
          <View style={styles.row}>
            <Text style={styles.topLabel}>Total Earnings</Text>
            <Text style={styles.topValue}>₹0</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.topLabel}>Mart Service Charge</Text>
            <Text style={styles.topValue}>₹0.00</Text>
          </View>
        </View>
      </View> */}

      {/* Tab Buttons */}
      {/* <View style={styles.tabContainer}>
        <View
          style={[styles.tabButton, selectedTab === 'All Transactions' && styles.activeTab]}
          onPress={() => setSelectedTab('All Transactions')}
        >
          <Text style={[styles.tabText, selectedTab === 'All Transactions' && styles.activeTabText]}>
            All Transactions
          </Text>
        </View> */}

        {/* <TouchableOpacity
          style={[styles.tabButton, selectedTab === 'Received Amount' && styles.activeTab]}
          onPress={() => setSelectedTab('Received Amount')}
        >
          <Text style={[styles.tabText, selectedTab === 'Received Amount' && styles.activeTabText]}>
            Received Amount
          </Text>
        </TouchableOpacity> */}
      {/* </View> */}

      {/* Transaction List */}
      <FlatList
        data={filteredTransactions}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingHorizontal: 5, paddingBottom: 20 }}
        ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 20 }}>No transactions found</Text>}
      />
    </View>
  );
};

export default WalletSummary;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f4f3',paddingBottom:30 },
  topCard_main: { backgroundColor: '#f6f4f3', paddingTop: 25 },
  topCard: {
    backgroundColor: '#14A6C8',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    padding: 10,
    paddingBottom:30,
    marginHorizontal: 20,
  },
  topLabel: { color: '#fff', fontSize: 15, fontWeight: '500' },
  topValue: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginTop: 4 },

  tabContainer: {
    flexDirection: 'row',
    width: '100%',
    marginTop: -20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 4,
 
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  tabButton: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 12 },
  tabText: { fontSize: 16, color: '#000' },
  activeTab: { backgroundColor: ColorPath.purple },
  activeTabText: { color: '#fff', fontWeight: 'bold' },

  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 12,
    margin: 7,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 4 },
  label: { fontSize: 14, color: '#323131ff', fontWeight: '500' },
  debit: { color: 'red', fontWeight: 'bold' },
  credit: { color: 'green', fontWeight: 'bold' },
  loader: { justifyContent: 'center', alignItems: 'center', flex: 1 },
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
