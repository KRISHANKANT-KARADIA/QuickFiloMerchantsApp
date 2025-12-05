import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
    FlatList,
    ActivityIndicator,
    Dimensions,
    PixelRatio
} from 'react-native';
import axios from 'axios';
import ColorPath from '../constant/ColorPath';
import AsyncStorage from "@react-native-async-storage/async-storage";
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

// Helper functions for responsive scaling
const scale = size => (width / 375) * size; // based on iPhone 8 width
const verticalScale = size => (height / 667) * size;
const moderateScale = (size, factor = 0.5) => size + (scale(size) - size) * factor;

const orderTypes = [
    '-------Current Orders-------',
    'Pending Orders',
    'Document Verification',
    'Call Verification',
    'Verified Orders',
    'Hold Orders',
    'Cancelled Orders',
    'Complete Orders',
];

// Order status mapping
const orderStatusMap = {
    'Pending Orders': "0",
    'Document Verification': "1",
    'Call Verification': "2",
    'Hold Orders': "3",
    'Verified Orders': "4",
    'Cancelled Orders': "5",
    'Complete Orders': "6",
};

const dummyOrder = [
    { id: 'dummy1', user: 'N/A', orderamount: 0, order_date: '', status: 'No Orders Available' },
];

const OrderDashboard = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState('Pending Orders');
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigation = useNavigation();

    const fetchOrders = async (status) => {
        setLoading(true);
        try {
            const token = await AsyncStorage.getItem('authToken');
            const vendorid = await AsyncStorage.getItem('vendorid');

            if (!token) return;

            const response = await axios.post(
                'https://api.pamit.in/api/v1/vendor/all-order/status',
                { venderid: vendorid, order_status: status },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (response.data?.success && response.data?.data?.length > 0) {
                setOrders(response.data.data);
            } else {
                setOrders(dummyOrder);
            }
        } catch (error) {
            console.log('Error fetching orders:', error.message);
            setOrders(dummyOrder);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setSelectedOrder('Pending Orders');
        fetchOrders(orderStatusMap['Pending Orders']);
    }, []);

    const handleSelect = (item) => {
        setSelectedOrder(item);
        setIsDropdownOpen(false);
        if (orderStatusMap[item] !== undefined) fetchOrders(orderStatusMap[item]);
    };

    const renderOrderCard = ({ item }) => {
        if (item.status === 'No Orders Available') {
            return (
                <View style={styles.noOrderCard}>
                    <Text style={styles.noOrderText}>No orders available</Text>
                </View>
            );
        }

        return (
            <View style={styles.orderCard}>
                <View style={styles.row}>
                    <Text style={styles.orderUser}>Order Id: {item.order_number}</Text>
                    <Text style={styles.orderAmount}>₹{item.orderamount}</Text>
                </View>
                <View style={[styles.row, { marginTop: verticalScale(5) }]}>
                    <Text style={styles.orderDate}>Date: {item.order_date ? new Date(item.order_date).toLocaleDateString() : 'N/A'}</Text>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => {
                            if (selectedOrder === "Document Verification") {
                                navigation.navigate("DocumentVerificationScreen", { orderId: item._id || item.id });
                            } else if (selectedOrder === "Call Verification") {
                                navigation.navigate("CallVerificationScreen", { orderId: item._id || item.id });
                            } else if (selectedOrder === "Verified Orders") {
                                navigation.navigate("VerifiedOrderScreen", { orderId: item._id || item.id });
                            } else if (selectedOrder === "Hold Orders") {
                                navigation.navigate("HoldOrderReasonScreen", {
                                    ordernu: item._id || item.id,
                                    orderId: item.order_number,
                                    orderamount: item.orderamount,
                                    rejectionreason: item.order_rejection_reason
                                });
                            } else if (selectedOrder === "Cancelled Orders") {
                                navigation.navigate("CancelledOrderScreen", { orderId: item._id || item.id });
                            } else if (selectedOrder === "Complete Orders") {
                                navigation.navigate("CompleteOrderScreen", { orderId: item._id || item.id });
                            } else {
                                navigation.navigate("LoanDetails", {
                                    orderId: item._id || item.id,
                                    orderamout: item.orderamount,
                                    tenure: item.tenure
                                });
                            }
                        }}
                    >
                             <LinearGradient
                                                        colors={['#07C0F6', '#90F5B9', '#CBF6A7']}
                                                        start={{ x: 0, y: 0 }}
                                                        end={{ x: 1, y: 1 }}
                                                        style={[StyleSheet.absoluteFillObject ,{borderRadius: 20}] }
                                                      />
                        <Text style={styles.buttonText}>View Details</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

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
            Order DashBoard
          </Text>
          <View style={styles.rightPlaceholder} />
        </View>
            <View style={styles.dropdownWrapper}>
                <TouchableOpacity
                    style={styles.dropdownButton}
                    onPress={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                    <Text style={styles.dropdownText}>{selectedOrder}</Text>
                    <Image
                        source={isDropdownOpen
                            ? require('../assets/images-marchent/chevron-up.png')
                            : require('../assets/images-marchent/chevron-down.png')}
                        style={styles.chevronIcon}
                    />
                </TouchableOpacity>

                {isDropdownOpen && (
                    <View style={styles.dropdownList}>
                        {orderTypes.map((item, index) => (
                            <TouchableOpacity key={index} style={styles.dropdownItem} onPress={() => handleSelect(item)}>
                                <Text style={styles.dropdownItemText}>{item}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}
            </View>

            {loading ? (
                <ActivityIndicator size="large" color={ColorPath.primary} style={{ marginTop: verticalScale(30) }} />
            ) : (
                <FlatList
                    data={orders}
                    keyExtractor={(item, index) => item._id || item.id || index.toString()}
                    renderItem={renderOrderCard}
                    contentContainerStyle={{ paddingBottom: verticalScale(20) }}
                />
            )}
        </View>
    );
};

export default OrderDashboard;

const styles = StyleSheet.create({
   container: { flex: 1, backgroundColor: "#f6f4f3" },
    dropdownWrapper: { margin: scale(15) },
    dropdownButton: {
        backgroundColor: '#fff',
        borderRadius: moderateScale(25),
        paddingVertical: verticalScale(10),
        paddingHorizontal: scale(15),
        elevation: 5,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    dropdownText: { fontSize: moderateScale(16), color: '#000', flex: 1 },
    chevronIcon: { width: scale(20), height: scale(20), marginLeft: scale(10), resizeMode: 'contain' },
    dropdownList: { backgroundColor: '#fff', marginTop: verticalScale(5), borderRadius: moderateScale(10), elevation: 5, paddingVertical: verticalScale(5) },
    dropdownItem: { paddingVertical: verticalScale(15), paddingHorizontal: scale(15) },
    dropdownItemText: { fontSize: moderateScale(15), color: '#333' },
    orderCard: { backgroundColor: '#fff', marginHorizontal: scale(15), marginVertical: verticalScale(8), borderRadius: moderateScale(10), padding: scale(15), elevation: 3 },
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    orderUser: { fontSize: moderateScale(16), fontWeight: '600', color: '#000' },
    orderAmount: { fontSize: moderateScale(16), fontWeight: '600', color: '#4F3D56' },
    orderDate: { fontSize: moderateScale(14), color: '#666' },
    button: { 
        // backgroundColor: ColorPath.greenblue,
         paddingVertical: verticalScale(5), paddingHorizontal: scale(15), borderRadius: moderateScale(20) },
    buttonText: { color: '#fff', fontWeight: '500', fontSize: moderateScale(14) },
    noOrderCard: { backgroundColor: '#fff', marginHorizontal: scale(15), marginVertical: verticalScale(20), borderRadius: moderateScale(10), padding: scale(20), alignItems: 'center', justifyContent: 'center', elevation: 3 },
    noOrderText: { fontSize: moderateScale(16), fontWeight: '600', color: '#666' },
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




// import React, { useState, useEffect } from 'react';
// import { useNavigation } from '@react-navigation/native';
// import {
//     View,
//     Text,
//     TouchableOpacity,
//     StyleSheet,
//     Image,
//     FlatList,
//     ActivityIndicator,
// } from 'react-native';
// import axios from 'axios';
// import ColorPath from '../constant/ColorPath';
// import AsyncStorage from "@react-native-async-storage/async-storage";
// const orderTypes = [
//     '-------Current Orders-------',
//     'Pending Orders',
//     'Document Verification',
//     'Call Verification',
//     'Verified Orders',
//     'Hold Orders',
//     'Cancelled Orders',
//      'Complete Orders',
// ];

// // Order status mapping
// const orderStatusMap = {
//     'Pending Orders': "0",
//     'Document Verification':"1",
//     'Call Verification': "2",
//     'Hold Orders': "3",
//     'Verified Orders': "4",
//     'Cancelled Orders': "5",
//     'Complete Orders': "6",
// };

 

// const dummyOrder = [
//     {
//         id: 'dummy1',
//         user: 'N/A',
//         orderamount: 0,
//         order_date: '',
//         status: 'No Orders Available',
//     },
// ];

// const OrderDashboard = () => {
//     const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//     const [selectedOrder, setSelectedOrder] = useState('Pending Orders');
//     const [orders, setOrders] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const navigation = useNavigation();

//     // API Call function
//     const fetchOrders = async (status) => {
//         setLoading(true);
//         try {
//                const token = await AsyncStorage.getItem('authToken');
//                const vendorid = await AsyncStorage.getItem('vendorid');
               
//                 if (!token) return;

//                 console.log("token",token);
//             const response = await axios.post(
//                 'https://api.pamit.in/api/v1/vendor/all-order/status',
//                 {
//                     venderid: vendorid,
//                     order_status: status,
//                 },
//                 {
//                     headers: {
//                         Authorization: `Bearer ${token}`, 
//                     },
//                 }
//             );

//             console.log("data",response.data?.data);
//             if (response.data?.success && response.data?.data?.length > 0) {
//                 setOrders(response.data.data);
//             } else {
//                 setOrders(dummyOrder); // dummy if no data
//             }
//         } catch (error) {
//             console.log('Error fetching orders:', error.message);
//             setOrders(dummyOrder); // fallback dummy
//         } finally {
//             setLoading(false);
//         }
//     };

//     // Default load with Pending Orders
//     useEffect(() => {
//          setSelectedOrder('Pending Orders'); 
//         fetchOrders(orderStatusMap['Pending Orders']);
//     }, []);

//     const handleSelect = (item) => {
//         setSelectedOrder(item);
//         setIsDropdownOpen(false);

//         if (orderStatusMap[item] !== undefined) {
//             fetchOrders(orderStatusMap[item]);
//         }

//         if (item === 'Document Verification') {
//           fetchOrders(orderStatusMap['Document Verification']);
//         }
//         else if (item === 'Call Verification') {
//           fetchOrders(orderStatusMap['Call Verification']);
//         }
//         else if (item === 'Verified Orders') {
//           fetchOrders(orderStatusMap['Verified Orders']);
//         }

//           else if (item === 'Hold Orders') {
//           fetchOrders(orderStatusMap['Hold Orders']);
//         }
//          else if (item === 'Cancelled Orders') {
//           fetchOrders(orderStatusMap['Cancelled Orders']);
//         }
// else if (item === 'Complete Orders') {
//           fetchOrders(orderStatusMap['Complete Orders']);
//         }

        


        

       

        
//     };

//     // const renderOrderCard = ({ item }) => (
//     //     <View style={styles.orderCard}>
//     //         {/* First row: user ID left, amount right */}
//     //         <View style={styles.row}>
//     //             <Text style={styles.orderUser}>User: {item.user || item.id}</Text>
//     //             <Text style={styles.orderAmount}>₹{item.orderamount}</Text>
//     //         </View>

//     //         {/* Second row: order date left, button right */}
//     //         <View style={[styles.row, { marginTop: 5 }]}>
//     //             <Text style={styles.orderDate}>
//     //                 {item.order_date
//     //                     ? new Date(item.order_date).toLocaleDateString()
//     //                     : 'N/A'}
//     //             </Text>
//     //             {item.status !== 'No Orders Available' && (
//     //                 <TouchableOpacity style={styles.button}>
//     //                     <Text style={styles.buttonText}>View</Text>
//     //                 </TouchableOpacity>
//     //             )}
//     //         </View>

//     //         {/* Optional status display */}
//     //         {item.status === 'No Orders Available' && (
//     //             <Text style={styles.noOrder}>{item.status}</Text>
//     //         )}
//     //     </View>
//     // );

//     const renderOrderCard = ({ item }) => {
//     if (item.status === 'No Orders Available') {
//         return (
//             <View style={styles.noOrderCard}>
//                 <Text style={styles.noOrderText}>No orders available</Text>
//             </View>
//         );
//     }

//     return (
//         <View style={styles.orderCard}>
//             <View style={styles.row}>
//                 <Text style={styles.orderUser}>Order Id: {item.order_number}</Text>
//                 <Text style={styles.orderAmount}>Amount : ₹{item.orderamount}</Text>
//             </View>
//             <View style={[styles.row, { marginTop: 5 }]}>
//                 <Text style={styles.orderDate}>Date : 
//                     {item.order_date
//                         ? new Date(item.order_date).toLocaleDateString()
//                         : 'N/A'}
//                 </Text>
//                <TouchableOpacity
//   style={styles.button}
//   onPress={() => {
//     if (selectedOrder === "Document Verification") {
//       navigation.navigate("DocumentVerificationScreen", {
//         orderId: item._id || item.id,
//       });
//     } 
//     else if (selectedOrder === "Call Verification") {
//       navigation.navigate("CallVerificationScreen", {
//         orderId: item._id || item.id,
//       })
       
//     }

//      else if (selectedOrder === "Verified Orders") {
//       navigation.navigate("VerifiedOrderScreen", {
//         orderId: item._id || item.id,
//       });
//     } 
//     else if (selectedOrder === "Hold Orders") {
//         console.log("isd",item._id);
//       navigation.navigate("HoldOrderReasonScreen", {
//         ordernu: item._id || item.id,
//         orderId: item.order_number,
//          orderamount: item.orderamount,
//  rejectionreason: item.order_rejection_reason
//       });
//     } 

//     else if (selectedOrder === "Cancelled Orders") {
//       navigation.navigate("CancelledOrderScreen", {
//         orderId: item._id || item.id,
//       });
//     }
//      else if (selectedOrder === "Complete Orders") {
//       navigation.navigate("CompleteOrderScreen", {
//         orderId: item._id || item.id,
//       });
//     }  


     
    
//     else {
//       navigation.navigate("LoanDetails", {
//         orderId: item._id || item.id,
//         orderamout:item.orderamount,
//         tenure:item.tenure
//       });
//     }
//   }}
// >
//   <Text style={styles.buttonText}>View Details</Text>
// </TouchableOpacity>

//             </View>
//         </View>
//     );
// };

//     return (
//         <View style={styles.container}>
//             {/* Dropdown */}
//             <View style={styles.dropdownWrapper}>
//                 <TouchableOpacity
//                     style={styles.dropdownButton}
//                     onPress={() => setIsDropdownOpen(!isDropdownOpen)}
//                 >
//                     <Text style={styles.dropdownText}>{selectedOrder}</Text>
//                     <Image
//                         source={
//                             isDropdownOpen
//                                 ? require('../assets/images-marchent/chevron-up.png')
//                                 : require('../assets/images-marchent/chevron-down.png')
//                         }
//                         style={styles.chevronIcon}
//                     />
//                 </TouchableOpacity>

//                 {isDropdownOpen && (
//                     <View style={styles.dropdownList}>
//                         {orderTypes.map((item, index) => (
//                             <TouchableOpacity
//                                 key={index}
//                                 style={styles.dropdownItem}
//                                 onPress={() => handleSelect(item)}
//                             >
//                                 <Text style={styles.dropdownItemText}>{item}</Text>
//                             </TouchableOpacity>
//                         ))}
//                     </View>
//                 )}
//             </View>

//             {/* Loader */}
//             {loading ? (
//                 <ActivityIndicator
//                     size="large"
//                     color={ColorPath.primary}
//                     style={{ marginTop: 30 }}
//                 />
//             ) : (
//                 <FlatList
//                     data={orders}
//                     keyExtractor={(item, index) => item._id || item.id || index.toString()}
//                     renderItem={renderOrderCard}
//                     contentContainerStyle={{ paddingBottom: 20 }}
//                 />
//             )}
//         </View>
//     );
// };

// export default OrderDashboard;

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: "#f6f4f3",
//         paddingTop: 10,
//     },
//     dropdownWrapper: {
//         margin: 15,
//     },
//     dropdownButton: {
//         backgroundColor: '#fff',
//         borderRadius: 25,
//         paddingVertical: 10,
//         paddingHorizontal: 15,
//         elevation: 5,
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//     },
//     dropdownText: {
//         fontSize: 16,
//         color: '#000',
//         flex: 1,
//     },
//     chevronIcon: {
//         width: 20,
//         height: 20,
//         marginLeft: 10,
//         resizeMode: 'contain',
//     },
//     dropdownList: {
//         backgroundColor: '#fff',
//         marginTop: 5,
//         borderRadius: 10,
//         elevation: 5,
//         paddingVertical: 5,
//     },
//     dropdownItem: {
//         paddingVertical: 15,
//         paddingHorizontal: 15,
//     },
//     dropdownItemText: {
//         fontSize: 15,
//         color: '#333',
//     },
//     orderCard: {
//         backgroundColor: '#fff',
//         marginHorizontal: 15,
//         marginVertical: 8,
//         borderRadius: 10,
//         padding: 15,
//         elevation: 3,
//     },
//     row: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//     },
//     orderUser: {
//         fontSize: 16,
//         fontWeight: '600',
//         color: '#000',
//     },
//     orderAmount: {
//         fontSize: 16,
//         fontWeight: '600',
//         color: '#4F3D56',
//     },
//     orderDate: {
//         fontSize: 14,
//         color: '#666',
//     },
    
//     button: {
//         backgroundColor: '#4F3D56',
//         paddingVertical: 5,
//         paddingHorizontal: 15,
//         borderRadius: 20,
//     },
//     buttonText: {
//         color: '#fff',
//         fontWeight: '500',
//     },
//     noOrder: {
//         fontSize: 14,
//         color: '#666',
//         marginTop: 10,
//         textAlign: 'center',
//     },
//     noOrderCard: {
//     backgroundColor: '#fff',
//     marginHorizontal: 15,
//     marginVertical: 20,
//     borderRadius: 10,
//     padding: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//     elevation: 3,
// },
// noOrderText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#666',
// },

// });
