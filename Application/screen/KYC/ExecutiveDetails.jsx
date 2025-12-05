import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, ActivityIndicator, Alert, Platform, Dimensions, Animated } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import * as Animatable from 'react-native-animatable';
import ColorPath from '../../constant/ColorPath';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient';
const { width } = Dimensions.get('window');
const ExecutiveDetails = () => {
    const navigation = useNavigation();
    const route = useRoute();

    const {

        vendorName,
        vendorEmail,
        shopName,
        mobileNumber,
        address,
        gstin,

        accountHolder,
        vendorPhoneNumber,
        accountNumber,
        ifsc,
        bankName
    } = route.params || {};




    // Dropdown states
    const [executiveOpen, setExecutiveOpen] = useState(false);
    const [executiveValue, setExecutiveValue] = useState(null);
    const [executiveItems, setExecutiveItems] = useState([]);

    const [areaOpen, setAreaOpen] = useState(false);
    const [areaValue, setAreaValue] = useState(null);
    const [areaItems, setAreaItems] = useState([]);

    const [loading, setLoading] = useState(false);


    const [alertMessage, setAlertMessage] = useState('');
    const [alertAnim] = useState(new Animated.Value(-80));

    const showAlert = (message) => {
        setAlertMessage(message);
        Animated.timing(alertAnim, {
            toValue: 20,
            duration: 300,
            useNativeDriver: false,
        }).start(() => {
            setTimeout(() => {
                Animated.timing(alertAnim, {
                    toValue: -80,
                    duration: 300,
                    useNativeDriver: false,
                }).start();
            }, 3000); // 3 seconds
        });
    };


    // Fetch executives
    const fetchExecutives = async () => {
        try {
            setLoading(true);
            const token = await AsyncStorage.getItem("authToken");
            if (!token) {
                Alert.alert("Error", "No token found. Please login again.");
                return;
            }

            const res = await axios.get("https://api.pamit.in/api/v1/vendor/executives", {
                headers: { Authorization: `Bearer ${token}` }
            });

            console.log("dtat", res.data);
            if (res.data.success) {
                const mappedExecutives = res.data.data.map(exec => ({
                    label: exec.name,
                    value: exec._id
                }));
                setExecutiveItems(mappedExecutives);
            } else {
                Alert.alert("Error", res.data.message || "Failed to load executives");
            }
        } catch (err) {
            console.error("Executives API Error:", err.message);
            Alert.alert("Error", "Something went wrong while fetching executives");
        } finally {
            setLoading(false);
        }
    };

    // Fetch areas
    const fetchAreas = async () => {
        try {
            setLoading(true);
            const token = await AsyncStorage.getItem("authToken");
            if (!token) {
                Alert.alert("Error", "No token found. Please login again.");
                return;
            }

            const res = await axios.get("https://api.pamit.in/api/v1/vendor/shop/areas", {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (res.data.success) {
                const mappedAreas = res.data.data.map(area => ({
                    label: area.area, // use API field name
                    value: area._id
                }));
                setAreaItems(mappedAreas);
            } else {
                Alert.alert("Error", res.data.message || "Failed to load areas");
            }
        } catch (err) {
            console.error("Areas API Error:", err.message);
            Alert.alert("Error", "Something went wrong while fetching areas");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchExecutives();
        fetchAreas();
    }, []);


    const handleNext = () => {
        if (!executiveValue) {
            showAlert("Please select an executive");
            return;
        }

        if (!areaValue) {
            showAlert("Please select an area");
            return;
        }

        // Navigate if validation passes
        navigation.navigate('KYCDocuments', {
            vendorName,
            vendorEmail,
            shopName,
            mobileNumber,
            address,
            gstin,

            accountHolder,
            vendorPhoneNumber,
            accountNumber,
            ifsc,

            bankName,
            executiveValue,
            areaValue
        });




    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
            <Animated.View style={[styles.alertContainer, { top: alertAnim }]}>
                <Text style={styles.alertText}>{alertMessage}</Text>
            </Animated.View>
            <Image
                source={require('../../assets/quick/logoqr.png')}

                style={styles.logo}
                resizeMode="contain"
            />

            <Text style={styles.title}>BUSINESS KYC</Text>

            <Animatable.Text animation="fadeInLeft" style={styles.sectionTitle}>Executive Details</Animatable.Text>

            {loading && <ActivityIndicator size="large" color={ColorPath.purple} />}

            <DropDownPicker
                open={executiveOpen}
                value={executiveValue}
                items={executiveItems}
                setOpen={setExecutiveOpen}
                setValue={setExecutiveValue}
                setItems={setExecutiveItems}
                style={styles.dropdown}
                dropDownContainerStyle={styles.dropdownContainer}
                placeholder="-------Select Executive-------"
                zIndex={3000}
                zIndexInverse={1000}
            />

            <DropDownPicker
                open={areaOpen}
                value={areaValue}
                items={areaItems}
                setOpen={setAreaOpen}
                setValue={setAreaValue}
                setItems={setAreaItems}
                style={styles.dropdown}
                dropDownContainerStyle={styles.dropdownContainer}
                placeholder="-------Select Area-------"
                searchable={true}              // ✅ enable search
                searchPlaceholder="Search area..."  // ✅ placeholder in search bar
                zIndex={2000}
                zIndexInverse={2000}
            />


            {/* <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.backText}>Back</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={styles.nextButton} 
                    onPress={() => navigation.navigate('KYCDocuments', {
                        MobileNumber,
                        vendorName,
                        vendorEmail,
                        shopName,
                        address,
                        gstin,
                        accountHolder,
                        accountNumber,
                        ifsc,
                        bankName,
                        executiveValue,
                        areaValue
                    })}
                >
                    <Text style={styles.nextText}>Next</Text>
                </TouchableOpacity>
            </View> */}



            <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <LinearGradient
                        colors={['#07C0F6', '#90F5B9', '#CBF6A7']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={[StyleSheet.absoluteFillObject, { borderRadius: 20 }]}
                    />
                    <Text style={styles.backText}>Back</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
                    <LinearGradient
                        colors={['#07C0F6', '#90F5B9', '#CBF6A7']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={[StyleSheet.absoluteFillObject, { borderRadius: 20 }]}
                    />
                    <Text style={styles.nextText}>Next</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

export default ExecutiveDetails;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f6f4f3", padding: 20 },
    logo: { width: 160, height: 80, alignSelf: 'center', marginBottom: 8, marginTop: 50 },
    title: { fontSize: 18, textAlign: 'center', color: '#11437E', marginBottom: 20, fontFamily: 'DM Sans Regular', marginTop: 10 },
    sectionTitle: { fontSize: 16, fontWeight: '500', marginBottom: 12, color: '#000', fontFamily: 'DM Sans Regular' },
    dropdown: { backgroundColor: "#f6f4f3", borderRadius: 8, borderColor: "#b4b4b4ff", marginVertical: 12, height: 55 },
    dropdownContainer: { backgroundColor: ColorPath.inputback, borderColor: "#b4b4b4ff" },
    buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
    backButton: { flex: 0.48, paddingVertical: 14, borderRadius: 50 },
    nextButton: { flex: 0.48, paddingVertical: 14, borderRadius: 50 },
    backText: { color: '#fff', fontWeight: '500', textAlign: 'center' },
    nextText: { color: '#fff', fontWeight: '500', textAlign: 'center' },

    alertContainer: {
        position: 'absolute',
        width: width - 40,
        left: 20,
        backgroundColor: ColorPath.purple,
        padding: 12,
        borderRadius: 8,
        zIndex: 1000,
        elevation: 5,
    },
    alertText: {
        color: '#fff',
        fontWeight: '500',
        textAlign: 'center',
    },
});
