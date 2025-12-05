import React, { useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    ScrollView,
    Alert,
} from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import * as Animatable from 'react-native-animatable';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import ColorPath from '../../constant/ColorPath';
import Loader from "../Loader";
import LinearGradient from 'react-native-linear-gradient';

const OtherDocuments = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const [loading, setLoading] = useState(false);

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

        bankName,
        executiveValue,
        areaValue,

        selectedImages: mainKYCImages = {}

    } = route.params || {};



    const documents = [
        { title: 'Other Document 1', key: 'other_document1', icon: require('../../assets/img/id-card.png') },
        { title: 'Other Document 2', key: 'other_document2', icon: require('../../assets/img/id-card.png') },
        { title: 'Other Document 3', key: 'other_document3', icon: require('../../assets/img/id-card.png') },
        { title: 'Other Document 4', key: 'other_document4', icon: require('../../assets/img/id-card.png') },
        { title: 'Other Document 5', key: 'other_document5', icon: require('../../assets/img/id-card.png') },
    ];

    const [otherImages, setOtherImages] = useState({});

    const pickImage = (key) => {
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
                                setOtherImages(prev => ({ ...prev, [key]: uri }));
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
                                setOtherImages(prev => ({ ...prev, [key]: uri }));
                            }
                        });
                    }
                },
                { text: "Cancel", style: "cancel" }
            ]
        );
    };

    const submitKYC = async () => {
        try {
            setLoading(true);
            const token = await AsyncStorage.getItem("authToken");
            const vendorid = await AsyncStorage.getItem("vendorid");

            if (!token) {
                Alert.alert("Error", "No token found. Please login again.");
                setLoading(false);
                return;
            }

            const formData = new FormData();
            formData.append('vendorid', vendorid || '');
            formData.append('vendorshoparea', areaValue || '');
            formData.append('fullname', vendorName || '');
            formData.append('email', vendorEmail || '');
            formData.append('shopname', shopName || '');
            formData.append('shop_phone', mobileNumber || '');
            formData.append('shopgst', gstin || '');
            formData.append('address', address || '');
            formData.append('lat', '78.7888');
            formData.append('long', '126.9000');
            formData.append('city', 'Jaipur');
            formData.append('state', 'Rajasthan');
            formData.append('pincode', '302017');
            formData.append('executivename', executiveValue || '');
            formData.append('accountholder', accountHolder || '');
            formData.append('accountnumber', accountNumber || '');
            formData.append('account_mobile_number', vendorPhoneNumber || '');
            formData.append('bankname', bankName || '');
            formData.append('ifsc', ifsc || '');

            // Append main KYC images
            Object.keys(mainKYCImages).forEach(key => {
                formData.append(key, {
                    uri: mainKYCImages[key],
                    type: 'image/jpeg',
                    name: `${key}.jpg`
                });
            });

            // Append other docs
            Object.keys(otherImages).forEach(key => {
                formData.append(key, {
                    uri: otherImages[key],
                    type: 'image/jpeg',
                    name: `${key}.jpg`
                });
            });

            console.log("📸 Main KYC Images:", mainKYCImages);
            console.log("📸 Other Docs:", otherImages);

            const res = await axios.post(
                'https://api.pamit.in/api/v1/vendor/store/business',
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'multipart/form-data'
                    }
                }
            );

            console.log("✅ Response:", res.data);

            if (res.data.success) {
                Alert.alert("Success", "KYC submitted successfully");
                navigation.navigate('BusinessCategory');
            } else {
                Alert.alert("Error", res.data.message || "Failed to submit KYC");
            }
        } catch (err) {
            console.error("❌ KYC Submit Error:", err.response?.data || err.message);
            Alert.alert("Error", err.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
            <Image
                source={require('../../assets/quick/logoqr.png')}
                style={styles.logo}
                resizeMode="contain"
            />

            <Text style={styles.title}>BUSINESS KYC</Text>

            <Animatable.Text animation="fadeInLeft" style={styles.sectionTitle}>
                Other Documents
            </Animatable.Text>

            <View style={styles.grid}>
                {documents.map((doc, index) => (
                    <TouchableOpacity
                        key={index}
                        style={styles.card}
                        onPress={() => pickImage(doc.key)}
                    >
                        <Image
                            source={otherImages[doc.key] ? { uri: otherImages[doc.key] } : doc.icon}
                            style={otherImages[doc.key] ? styles.fullImage : styles.icon}
                            resizeMode={otherImages[doc.key] ? "cover" : "contain"}
                        />
                        <Text style={styles.cardText}>{doc.title}</Text>
                    </TouchableOpacity>
                ))}
            </View>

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

                <TouchableOpacity style={styles.nextButton} onPress={submitKYC}>
                    <LinearGradient
                        colors={['#07C0F6', '#90F5B9', '#CBF6A7']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={[StyleSheet.absoluteFillObject, { borderRadius: 20 }]}
                    />
                    <Text style={styles.nextText}>Next</Text>
                </TouchableOpacity>
            </View>
            <Loader visible={loading} />
        </ScrollView>
    );
};

export default OtherDocuments;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f6f4f3", padding: 20 },
    logo: { width: 160, height: 80, alignSelf: 'center', marginBottom: 8, marginTop: 30 },
    title: { fontSize: 18, textAlign: 'center', color: '#11437E', marginBottom: 20, marginTop: 10 },
    sectionTitle: { fontSize: 16, fontWeight: '500', marginBottom: 12, color: '#000' },
    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    card: { width: '48%', backgroundColor: '#fff', borderRadius: 8, paddingVertical: 15, alignItems: 'center', marginBottom: 15, elevation: 4, overflow: "hidden" },
    icon: { width: 70, height: 70, marginBottom: 9, borderRadius: 5 },
    fullImage: { width: "100%", height: 200, borderRadius: 8, marginBottom: 9 },
    cardText: { fontSize: 13, fontWeight: "500", textAlign: 'center', color: "#333" },
    buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, marginBottom: 50 },
    backButton: { flex: 0.48, paddingVertical: 14, borderRadius: 50 },
    nextButton: { flex: 0.48, paddingVertical: 14, borderRadius: 50 },
    backText: { color: '#fff', fontWeight: '500', textAlign: 'center' },
    nextText: { color: '#fff', fontWeight: '500', textAlign: 'center' },
});
