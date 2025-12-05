import React, { useEffect, useState, useCallback } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Dimensions,
    Image,
    Alert,
    ActivityIndicator,
    SafeAreaView,BackHandler
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import ColorPath from "../constant/ColorPath";
import Toast from 'react-native-toast-message';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from "react-native-linear-gradient";

const numColumns = 3;
const screenWidth = Dimensions.get("window").width;
const boxSize = (screenWidth - 60) / numColumns;

const checkIcon = require('../assets/img/check.png'); 

const BusinessCategory = () => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets(); // get safe area for bottom
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitLoading, setSubmitLoading] = useState(false);
    const [authToken, setAuthToken] = useState(null);
    const [selectedCategories, setSelectedCategories] = useState([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const token = await AsyncStorage.getItem('authToken');
                if (!token) {
                    Alert.alert("Error", "No auth token found. Please login again.");
                    setLoading(false);
                    return;
                }
                setAuthToken(token);

                const res = await axios.get('https://api.pamit.in/api/v1/vendor/categories', {
                    headers: { Authorization: `Bearer ${token}` }
                });

                if (res.data.success) {
                    const mappedCategories = res.data.data.map(item => ({
                        id: item._id,
                        title: item.name,
                        image: `https://api.pamit.in${item.image}`
                    }));
                    setCategories(mappedCategories);
                } else {
                    Alert.alert("Error", res.data.message || "Failed to fetch categories");
                }
            } catch (error) {
                console.error("Fetch Categories Error:", error.message);
                Alert.alert("Error", "Something went wrong while fetching categories");
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();



         const backAction = () => {
              // Return true to disable back button
              // Return false to allow default behavior
              return true; 
            };
        
            const backHandler = BackHandler.addEventListener(
              "hardwareBackPress",
              backAction
            );
    }, []);

    const toggleCategory = useCallback((id) => {
        setSelectedCategories(prev => 
            prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
        );
    }, []);

    const renderItem = useCallback(({ item }) => {
        const isSelected = selectedCategories.includes(item.id);
        return (
            <TouchableOpacity
                activeOpacity={0.8}
                style={[styles.card, isSelected && styles.selectedCard]}
                onPress={() => toggleCategory(item.id)}
            >
                <Image source={{ uri: item.image }} style={styles.cardImage} resizeMode="contain" />
                <Text style={styles.cardText}>{item.title}</Text>
                {isSelected && <Image source={checkIcon} style={styles.checkIcon} />}
            </TouchableOpacity>
        );
    }, [selectedCategories, toggleCategory]);

    const handleUpdateNow = async () => {
        if (selectedCategories.length === 0) {
            Alert.alert("Validation Error", "Please select at least one category.");
            return;
        }

        setSubmitLoading(true);

        try {
            const vendorId = await AsyncStorage.getItem('vendorid');
            if (!vendorId) {
                Alert.alert("Error", "Vendor ID missing. Please login again.");
                setSubmitLoading(false);
                return;
            }

            const res = await axios.post(
                'https://api.pamit.in/api/v1/vendor/store/categories',
                { 
                    vendorid: vendorId,
                    categories: selectedCategories 
                },
                { headers: { Authorization: `Bearer ${authToken}` } }
            );

            console.log("Store Categories Response:", res.data);

            if (res.data.success) {
                Toast.show({
                    type: 'success',
                    text1: res.data.message || "Categories updated successfully.",
                    position: 'bottom',
                });

                // Navigate based on vendor_journey_status
                if (res.data.vendor_journey_status === "3" || res.data.vendor_journey_status === "4") {
                    navigation.replace('BottomTabs');
                } else if (res.data.vendor_journey_status === "2") {
                    navigation.replace('BusinessCategory');
                } else {
                    navigation.replace('BusinessKYC');
                }
            } else {
                Alert.alert("Error", res.data.message || "Failed to update categories");
            }
        } catch (err) {
            console.error("Update Categories Error:", err.message);
            Alert.alert("Error", "Something went wrong while updating categories");
        } finally {
            setSubmitLoading(false);
        }
    };

    if (loading) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={ColorPath.purple} />
            </View>
        );
    }

    return (
        <SafeAreaView style={[styles.container, { paddingBottom: insets.bottom || 20 }]}>
            <Text style={styles.heading}>Business Category</Text>

            <FlatList
                data={categories}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                numColumns={numColumns}
                contentContainerStyle={styles.grid}
                extraData={selectedCategories}
            />

            {/* Sticky Button */}
            <TouchableOpacity 
                style={[styles.button, { bottom: (insets.bottom || 20) }]} 
                activeOpacity={0.9} 
                onPress={handleUpdateNow}
                disabled={submitLoading}
            >
                    <LinearGradient
                                                    colors={['#07C0F6', '#90F5B9', '#CBF6A7']}
                                                    start={{ x: 0, y: 0 }}
                                                    end={{ x: 1, y: 1 }}
                                                  style={[StyleSheet.absoluteFillObject ,{borderRadius: 20}] }
                                                />
                {submitLoading ? (
                    <ActivityIndicator size="small" color="#fff" />
                ) : (
                    <Text style={styles.buttonText}>Submit Now</Text>
                )}
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default BusinessCategory;

const styles = StyleSheet.create({
    container: { flex: 1, paddingTop: 30, paddingHorizontal: 10, backgroundColor: "#f6f4f3" },
    heading: { fontSize: 22, fontWeight: "700", textAlign: "center", marginBottom: 50, color: "#222",marginTop:20 },
    grid: { justifyContent: "center", paddingBottom: 100 }, // extra padding to avoid button overlap
    card: {
        width: boxSize,
        height: 150,
        borderRadius: 12,
        margin: 7,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        elevation: 3,
    },
    selectedCard: {
        borderWidth: 2,
        borderColor: ColorPath.purple,
    },
    cardImage: { width: 60, height: 60, marginBottom: 8 },
    cardText: { fontSize: 13, textAlign: "center", fontWeight: "600", color: "#333", paddingHorizontal: 7, fontFamily: 'DM Sans Regular' },
    checkIcon: {
        width: 24,
        height: 24,
        position: 'absolute',
        top: 8,
        right: 8,
    },
    button: {
        position: 'absolute',
        left: 20,
        right: 20,
        // backgroundColor: ColorPath.purple,
        paddingVertical: 16,
        borderRadius: 50,
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.15,
        marginBottom:20,
        shadowOffset: { width: 0, height: 3 },
        elevation: 5,
    },
    buttonText: { color: "#fff", fontSize: 17, fontWeight: "700" },
});


// import React, { useEffect, useState, useCallback } from "react";
// import {
//     View,
//     Text,
//     StyleSheet,
//     FlatList,
//     TouchableOpacity,
//     Dimensions,
//     Image,
//     Alert,
//     ActivityIndicator,SafeAreaView 
// } from "react-native";
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import axios from 'axios';
// import ColorPath from "../constant/ColorPath";
// import Toast from 'react-native-toast-message';
// import { useNavigation } from '@react-navigation/native';

// const numColumns = 3;
// const screenWidth = Dimensions.get("window").width;
// const boxSize = (screenWidth - 60) / numColumns;

// const checkIcon = require('../assets/img/check.png'); 

// const BusinessCategory = () => {
//     const navigation = useNavigation();
//     const [categories, setCategories] = useState([]);
//     const [loading, setLoading] = useState(true); // For fetching categories
//     const [submitLoading, setSubmitLoading] = useState(false); // For API call
//     const [authToken, setAuthToken] = useState(null);
//     const [selectedCategories, setSelectedCategories] = useState([]);

//     // Fetch categories from API
//     useEffect(() => {
//         const fetchCategories = async () => {
//             try {
//                 const token = await AsyncStorage.getItem('authToken');
//                 if (!token) {
//                     Alert.alert("Error", "No auth token found. Please login again.");
//                     setLoading(false);
//                     return;
//                 }
//                 setAuthToken(token);

//                 const res = await axios.get('https://api.pamit.in/api/v1/vendor/categories', {
//                     headers: { Authorization: `Bearer ${token}` }
//                 });

//                 if (res.data.success) {
//                     const mappedCategories = res.data.data.map(item => ({
//                         id: item._id,
//                         title: item.name,
//                         image: `https://api.pamit.in${item.image}`
//                     }));
//                     setCategories(mappedCategories);
//                 } else {
//                     Alert.alert("Error", res.data.message || "Failed to fetch categories");
//                 }
//             } catch (error) {
//                 console.error("Fetch Categories Error:", error.message);
//                 Alert.alert("Error", "Something went wrong while fetching categories");
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchCategories();
//     }, []);

//     const toggleCategory = useCallback((id) => {
//         setSelectedCategories(prev => 
//             prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
//         );
//     }, []);

//     const renderItem = useCallback(({ item }) => {
//         const isSelected = selectedCategories.includes(item.id);
//         return (
//             <TouchableOpacity
//                 activeOpacity={0.8}
//                 style={[styles.card, isSelected && styles.selectedCard]}
//                 onPress={() => toggleCategory(item.id)}
//             >
//                 <Image source={{ uri: item.image }} style={styles.cardImage} resizeMode="contain" />
//                 <Text style={styles.cardText}>{item.title}</Text>
//                 {isSelected && <Image source={checkIcon} style={styles.checkIcon} />}
//             </TouchableOpacity>
//         );
//     }, [selectedCategories, toggleCategory]);

//     const handleUpdateNow = async () => {
//         if (selectedCategories.length === 0) {
//             Alert.alert("Validation Error", "Please select at least one category.");
//             return;
//         }

//         setSubmitLoading(true); // Show loader during API call

//         try {
//             const vendorId = await AsyncStorage.getItem('vendorid');
//             if (!vendorId) {
//                 Alert.alert("Error", "Vendor ID missing. Please login again.");
//                 setSubmitLoading(false);
//                 return;
//             }

//             const res = await axios.post(
//                 'https://api.pamit.in/api/v1/vendor/store/categories',
//                 { 
//                     vendorid: vendorId,
//                     categories: selectedCategories 
//                 },
//                 { headers: { Authorization: `Bearer ${authToken}` } }
//             );

//             console.log("Store Categories Response:", res.data);

//             if (res.data.success) {
//                 Toast.show({
//                     type: 'success',
//                     text1: res.data.message || "Categories updated successfully.",
//                     position: 'bottom',
//                 });

//                 // Navigate based on vendor_journey_status returned from API
//                 if(res.data.vendor_journey_status === "3"){
//                     navigation.replace('BottomTabs');
//                 } 
//                 else if(res.data.vendor_journey_status === "4"){
//                     navigation.replace('BottomTabs');
//                 }
                
//                 else if(res.data.vendor_journey_status === "2"){
//                     navigation.replace('BusinessCategory');
//                 } else {
//                     navigation.replace('BusinessKYC');
//                 }
//             } else {
//                 Alert.alert("Error", res.data.message || "Failed to update categories");
//             }
//         } catch (err) {
//             console.error("Update Categories Error:", err.message);
//             Alert.alert("Error", "Something went wrong while updating categories");
//         } finally {
//             setSubmitLoading(false); // Hide loader
//         }
//     };

//     if (loading) {
//         return (
//             <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
//                 <ActivityIndicator size="large" color={ColorPath.purple} />
//             </View>
//         );
//     }

//     return (
//          <SafeAreaView style={styles.container}>
//         <View style={styles.container}>
//             <Text style={styles.heading}>Business Category</Text>
//             <FlatList
//                 data={categories}
//                 renderItem={renderItem}
//                 keyExtractor={(item) => item.id}
//                 numColumns={numColumns}
//                 contentContainerStyle={styles.grid}
//                 extraData={selectedCategories}
//             />

//             <TouchableOpacity 
//                 style={styles.button} 
//                 activeOpacity={0.9} 
//                 onPress={handleUpdateNow}
//                 disabled={submitLoading} // disable while API call
//             >
//                 {submitLoading ? (
//                     <ActivityIndicator size="small" color="#fff" />
//                 ) : (
//                     <Text style={styles.buttonText}>Submit Now</Text>
//                 )}
//             </TouchableOpacity>
//         </View>
//         </SafeAreaView>
//     );
// };

// export default BusinessCategory;

// const styles = StyleSheet.create({
//     container: {  paddingTop: 30, paddingHorizontal: 10, backgroundColor: "#f6f4f3" },
//     heading: { fontSize: 22, fontWeight: "700", textAlign: "center", marginBottom: 20, color: "#222", textDecorationLine: "underline" },
//     grid: { justifyContent: "center", paddingBottom: 20 },
//     card: {
//         width: boxSize,
//         height: 150,
//         borderRadius: 12,
//         margin: 7,
//         justifyContent: "center",
//         alignItems: "center",
//         backgroundColor: "#fff",
//         shadowColor: "#000",
//         shadowOpacity: 0.1,
//         shadowOffset: { width: 0, height: 2 },
//         elevation: 3,
//     },
//     selectedCard: {
//         borderWidth: 2,
//         borderColor: ColorPath.purple,
//     },
//     cardImage: { width: 60, height: 60, marginBottom: 8 },
//     cardText: { fontSize: 13, textAlign: "center", fontWeight: "600", color: "#333", paddingHorizontal: 7, fontFamily: 'DM Sans Regular' },
//     checkIcon: {
//         width: 24,
//         height: 24,
//         position: 'absolute',
//         top: 8,
//         right: 8,
//     },
//     button: { marginTop: 190,marginBottom:50, backgroundColor: ColorPath.purple, paddingVertical: 16, borderRadius: 50, alignItems: "center", marginBottom: 20, shadowColor: "#000", shadowOpacity: 0.15, shadowOffset: { width: 0, height: 3 }, elevation: 5 },
//     buttonText: { color: "#fff", fontSize: 17, fontWeight: "700" },
// });
