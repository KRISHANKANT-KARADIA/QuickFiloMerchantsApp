// IMEScreen.js
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
  ActivityIndicator,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import ColorPath from '../constant/ColorPath';
import { useRoute, useNavigation } from '@react-navigation/native';

const IMEScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { orderamout, tenure, orderId } = route.params;

  const isMounted = useRef(false);

  const [imei1, setImei1] = useState('');
  const [imei2, setImei2] = useState('');
  const [serial, setSerial] = useState('');
  const [mobileBrand, setMobileBrand] = useState('');
  const [mobileName, setMobileName] = useState('');
  const [loading, setLoading] = useState(false);
  const [isUpdate, setIsUpdate] = useState(false);

  useEffect(() => {
    isMounted.current = true;
    fetchIMEIRecord();
    return () => {
      isMounted.current = false;
    };
  }, []);

  // Helper to safely show alert
  const showAlert = (title, message, callback) => {
    if (isMounted.current) {
      Alert.alert(title, message, callback);
    }
  };

  // Fetch existing IMEI record
  const fetchIMEIRecord = async () => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem('authToken');
      if (!token) {
        showAlert('Error', 'Authentication token not found');
        setLoading(false);
        return;
      }

      const res = await axios.get(
        `https://api.pamit.in/api/v1/vendor/devicelock/imeinumber/${orderId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data?.status) {
        const data = res.data.data;
        setImei1(data.imei1 || '');
        setImei2(data.imei2 || '');
        setSerial(data.serial || '');
        setMobileBrand(data.brand_name || '');
        setMobileName(data.mobile_name || '');
        setIsUpdate(true);
      } else {
        setIsUpdate(false);
      }
    } catch (err) {
      console.log('Fetch IMEI Error:', err?.response?.data || err.message);
      if (err.response?.status === 404 || err.response?.data?.message?.includes('not found')) {
        setIsUpdate(false);
      } else {
        showAlert('Error', 'Something went wrong while fetching IMEI record');
      }
    } finally {
      setLoading(false);
    }
  };

  // Insert or update IMEI record
  const handleSubmit = async () => {
    if (!imei1.trim() || !mobileBrand.trim() || !mobileName.trim()) {
      showAlert('Error', 'Please fill all required fields (IMEI1, Brand, Mobile Name)');
      return;
    }

    try {
      setLoading(true);
      const token = await AsyncStorage.getItem('authToken');
      if (!token) {
        showAlert('Error', 'Authentication token not found');
        setLoading(false);
        return;
      }

      const payload = isUpdate
        ? { orderid: orderId, imei1: imei1.trim(), imei2: imei2?.trim() || '' }
        : {
            orderid: orderId,
            imei1: imei1.trim(),
            imei2: imei2?.trim() || '',
            serial: serial?.trim() || '',
            brand_name: mobileBrand.trim(),
            mobile_name: mobileName.trim(),
          };

      const url = isUpdate
        ? `https://api.pamit.in/api/v1/vendor/devicelock/update/imeinumber`
        : `https://api.pamit.in/api/v1/vendor/devicelock/add/new/customer`;

      const res = await axios.post(url, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data?.status) {
        showAlert(
          'Success',
          res.data.message || (isUpdate ? 'IMEI updated successfully!' : 'IMEI inserted successfully!'),
          [
            {
              text: 'OK',
              onPress: () => {
                if (isUpdate) {
navigation.navigate('LoanDetails', { orderamout, tenure, orderId });              
                  //   routes: [{ name: 'LoanDetails', params: { orderamout, tenure, orderId } }],
                  // });
                } else {
                  navigation.navigate({
                    
                    routes: [{ name: 'PandingOrderScreen', params: { orderId } }],
                  });
                }
              },
            },
          ]
        );
      } else {
        showAlert('Error', res.data.message || 'Operation failed');
      }
    } catch (err) {
      console.error('Insert/Update IMEI Error:', err);
      const message = err.response?.data?.message || 'Something went wrong while saving IMEI';
      showAlert('Error', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        {/* Responsive header */}
        <View style={styles.headerContainer}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Image
              source={require('../assets/img/back-arrow.png')}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>
            Device Lock
          </Text>
          <View style={styles.rightPlaceholder} />
        </View>

        <Text style={styles.headerText}>{isUpdate ? 'Update IMEI Details' : 'Add IMEI Details'}</Text>

        {/* Form fields */}
        <View style={styles.card}>
          <Text style={styles.label}>IMEI 1 *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter IMEI 1"
            placeholderTextColor="#999"
            value={imei1}
            onChangeText={setImei1}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>IMEI 2</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter IMEI 2 (optional)"
            placeholderTextColor="#999"
            value={imei2}
            onChangeText={setImei2}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Serial No</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Serial Number"
            placeholderTextColor="#999"
            value={serial}
            onChangeText={setSerial}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Mobile Brand *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Mobile Brand"
            placeholderTextColor="#999"
            value={mobileBrand}
            onChangeText={setMobileBrand}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Mobile Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Mobile Name"
            placeholderTextColor="#999"
            value={mobileName}
            onChangeText={setMobileName}
          />
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={loading}>
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.submitText}>{isUpdate ? 'Update IMEI' : 'Insert IMEI'}</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default IMEScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f4f3' },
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
  card: { backgroundColor: '#fff', borderRadius: 8, padding: 12, marginBottom: 15, elevation: 2, marginHorizontal: 10 },
  label: { fontSize: 14, color: '#333', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16, color: '#000' },
  submitBtn: { backgroundColor: ColorPath.purple, paddingVertical: 14, borderRadius: 8, alignItems: 'center', marginTop: 20, marginHorizontal: 10 },
  submitText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});


// // IMEScreen.js


// import React, { useState } from 'react';
// import {
//   SafeAreaView,
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   Alert,
//   ActivityIndicator,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import axios from 'axios';
// import ColorPath from '../constant/ColorPath';
// import { useRoute, useNavigation } from '@react-navigation/native';

// const IMEScreen = () => {
//   const navigation = useNavigation();
//   const route = useRoute();
//   const { orderId } = route.params; 

//   const [imei1, setImei1] = useState('');
//   const [imei2, setImei2] = useState('');
//   const [serial, setSerial] = useState('');
//   const [mobileBrand, setMobileBrand] = useState('');
//   const [mobileName, setMobileName] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async () => {
//     // ✅ Validation
//     if (!imei1.trim() || !mobileBrand.trim() || !mobileName.trim()) {
//       Alert.alert('Error', 'Please fill all required fields (IMEI1, Brand, Mobile Name)');
//       return;
//     }

//     // ✅ Log fields before API
//     console.log({
//       order_id: orderId,
//       imei1: imei1,
//       imei2: imei2,
//       serial: serial,
//       brand_name: mobileBrand,
//       mobile_name: mobileName,
//     });

//     try {
//       setLoading(true);
//       const token = await AsyncStorage.getItem('authToken');
//       if (!token) {
//         Alert.alert('Error', 'Authentication token not found');
//         setLoading(false);
//         return;
//       }
//       console.log("token",token);

//       // ✅ API request
//       const res = await axios.post(
//         'https://api.pamit.in/api/v1/vendor/devicelock/add/new/customer',
//         {
//           orderid: orderId,
//           imei1: imei1,
//           imei2: imei2,
//           serial: serial, 
//           brand_name: mobileBrand,
//           mobile_name: mobileName,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       console.log("API Response:", res.data); 

//       if (res.data.status === 1) {
//         Alert.alert('Success', res.data.message || 'IMEI inserted successfully', [
//           {
//             text: 'OK',
//             onPress: () => navigation.reset({
//           index: 0,
//           routes: [{ name: 'OrderDashboard' }],
//         }),
//           },
//         ]);
//       } else {
//         Alert.alert('Error', res.data.message || 'Failed to insert IMEI');
//       }
//     } catch (err) {
//       console.error("Insert IMEI Error:", err);
//       Alert.alert('Error', 'Something went wrong while inserting IMEI');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 50 }}>
//         {/* Header */}
//         <Text style={styles.headerText}>IMEI Details</Text>

//         {/* IMEI 1 */}
//         <View style={styles.card}>
//           <Text style={styles.label}>IMEI 1 *</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter IMEI 1"
//             placeholderTextColor="#999"
//             value={imei1}
//             onChangeText={setImei1}
//             keyboardType="numeric"
//           />
//         </View>

//         {/* IMEI 2 */}
//         <View style={styles.card}>
//           <Text style={styles.label}>IMEI 2</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter IMEI 2 (optional)"
//             placeholderTextColor="#999"
//             value={imei2}
//             onChangeText={setImei2}
//             keyboardType="numeric"
//           />
//         </View>

//         {/* Serial No */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Serial No</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter Serial Number"
//             placeholderTextColor="#999"
//             value={serial}
//             onChangeText={setSerial}
//           />
//         </View>

//         {/* Mobile Brand */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Mobile Brand *</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter Mobile Brand"
//             placeholderTextColor="#999"
//             value={mobileBrand}
//             onChangeText={setMobileBrand}
//           />
//         </View>

//         {/* Mobile Name */}
//         <View style={styles.card}>
//           <Text style={styles.label}>Mobile Name *</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter Mobile Name"
//             placeholderTextColor="#999"
//             value={mobileName}
//             onChangeText={setMobileName}
//           />
//         </View>

//         {/* Submit Button */}
//         <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={loading}>
//           {loading ? (
//             <ActivityIndicator size="small" color="#fff" />
//           ) : (
//             <Text style={styles.submitText}>Insert IMEI</Text>
//           )}
//         </TouchableOpacity>
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// export default IMEScreen;

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f6f4f3' },
//   headerText: { fontSize: 18, fontWeight: 'bold', marginBottom: 20, color: '#000' },
//   card: {
//     backgroundColor: '#fff',
//     borderRadius: 8,
//     padding: 12,
//     marginBottom: 15,
//     elevation: 2,
//   },
//   label: { fontSize: 14, color: '#333', marginBottom: 6 },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 6,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 16,
//     color: '#000',
//   },
//   submitBtn: {
//     backgroundColor: ColorPath.purple,
//     paddingVertical: 14,
//     borderRadius: 8,
//     alignItems: 'center',
//     marginTop: 20,
//   },
//   submitText: { color: '#fff', fontSize: 16, fontWeight: '600' },
// });
