import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useState } from 'react';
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
import ColorPath from '../../constant/ColorPath';
import LinearGradient from 'react-native-linear-gradient';

const BusinessKYC = () => {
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
        bankName,
        executiveValue,
        areaValue
    } = route.params || {};





    // Main KYC documents
    const documents = [
        { title: 'Aadhar Card Front', key: 'aadhar_front', icon: require('../../assets/img/id-card.png') },
        { title: 'Aadhar Card Back', key: 'aadhar_back', icon: require('../../assets/img/id-card.png') },
        { title: 'Pan Card', key: 'pancard', icon: require('../../assets/img/notebook-tabs.png') },
        { title: 'Owner Profile', key: 'profilepic', icon: require('../../assets/img/user-round-pen.png') },
        { title: 'Shop Inside', key: 'shop_inside_image', icon: require('../../assets/img/store.png') },
        { title: 'Shop Front', key: 'shop_front_image', icon: require('../../assets/img/store.png') },
        { title: 'Shop Counter', key: 'shop_counter_image', icon: require('../../assets/img/id-card.png') },
        { title: 'GST', key: 'shop_gst_image', icon: require('../../assets/img/gst.jpg') },
        { title: 'Bank Documents', key: 'bank_document_image', icon: require('../../assets/img/landmark.png') },
    ];

    const [selectedImages, setSelectedImages] = useState({});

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
                                setSelectedImages(prev => ({ ...prev, [key]: uri }));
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
                                setSelectedImages(prev => ({ ...prev, [key]: uri }));
                            }
                        });
                    }
                },
                { text: "Cancel", style: "cancel" }
            ]
        );
    };

    const goToOtherDocuments = () => {
        const requiredKeys = documents.map(doc => doc.key);
        const missingDocs = requiredKeys.filter(key => !selectedImages[key]);

        if (missingDocs.length > 0) {
            Alert.alert(
                "Warning",
                `Please upload all required documents.}`
            );
            return;
        }

        navigation.navigate('OtherDocuments', {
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

            selectedImages
        });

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
                KYC Documents
            </Animatable.Text>

            <View style={styles.grid}>
                {documents.map((doc, index) => (
                    <TouchableOpacity
                        key={index}
                        style={styles.card}
                        onPress={() => pickImage(doc.key)}
                    >
                        <Image
                            source={selectedImages[doc.key] ? { uri: selectedImages[doc.key] } : doc.icon}
                            style={selectedImages[doc.key] ? styles.fullImage : styles.icon}
                            resizeMode={selectedImages[doc.key] ? "cover" : "contain"}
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

                <TouchableOpacity style={styles.nextButton} onPress={goToOtherDocuments}>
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

export default BusinessKYC;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f6f4f3", padding: 20 },
    logo: { width: 160, height: 80, alignSelf: 'center', marginBottom: 8 },
    title: { fontSize: 18, textAlign: 'center', color: '#11437E', marginBottom: 20 },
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
