import React, { useState, useEffect } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    ScrollView,
    Animated,
    TextInput,
    Dimensions,
    KeyboardAvoidingView,
    Platform,
    TouchableWithoutFeedback,
    Keyboard,
} from 'react-native';
import * as Animatable from 'react-native-animatable';
import ColorPath from '../../constant/ColorPath';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

const FloatingLabelInput = ({ label, value, onChangeText, secureTextEntry, keyboardType, maxLength }) => {
    const [isFocused, setIsFocused] = useState(false);
    const animatedIsFocused = new Animated.Value(value === "" ? 0 : 1);

    useEffect(() => {
        Animated.timing(animatedIsFocused, {
            toValue: isFocused || value !== "" ? 1 : 0,
            duration: 180,
            useNativeDriver: false,
        }).start();
    }, [isFocused, value]);

    const labelStyle = {
        position: "absolute",
        left: 12,
        top: animatedIsFocused.interpolate({
            inputRange: [0, 1],
            outputRange: [14, -8],
        }),
        fontSize: animatedIsFocused.interpolate({
            inputRange: [0, 1],
            outputRange: [16, 12],
        }),
        backgroundColor: "#f6f4f3",
        paddingHorizontal: 4,
        color: animatedIsFocused.interpolate({
            inputRange: [0, 1],
            outputRange: ["#7e7e7eff", "#464646ff"],
        }),
    };

    return (
        <View style={styles.inputContainer}>
            <Animated.Text style={labelStyle}>{label}</Animated.Text>
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChangeText}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                secureTextEntry={secureTextEntry}
                keyboardType={keyboardType}
                maxLength={maxLength}
            />
        </View>
    );
};

const VendorBankDetails = () => {
    const navigation = useNavigation();
    const route = useRoute();

    const { vendorName, vendorEmail, shopName, mobileNumber, address, gstin } = route.params || {};

    const [accountHolder, setAccountHolder] = useState('');
    const [vendorPhoneNumber, setVendorPhoneNumber] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [ifsc, setIfsc] = useState('');
    const [bankName, setBankName] = useState('');

    const [alertMessage, setAlertMessage] = useState('');
    const [alertAnim] = useState(new Animated.Value(-80));
    const [alertTimeout, setAlertTimeout] = useState(null);

    // Show alert function
    const showAlert = (message) => {
        // Clear previous timeout if exists
        if (alertTimeout) {
            clearTimeout(alertTimeout);
            setAlertTimeout(null);
        }

        setAlertMessage(message);

        // Slide alert up
        Animated.timing(alertAnim, {
            toValue: 20, // visible above bottom
            duration: 300,
            useNativeDriver: false,
        }).start();

        // Hide alert after 3 seconds
        const timeout = setTimeout(() => {
            Animated.timing(alertAnim, {
                toValue: -80, // slide down
                duration: 300,
                useNativeDriver: false,
            }).start(() => {
                setAlertMessage(''); // clear message
            });
        }, 3000);

        setAlertTimeout(timeout);
    };

    const handleNext = () => {
        if (!accountHolder.trim() || !vendorPhoneNumber.trim() || !bankName.trim() || !accountNumber.trim() || !ifsc.trim()) {
            showAlert("All fields are required");
            return;
        }

        // Mobile number validation
        const mobileRegex = /^[0-9]{10}$/;
        if (!mobileRegex.test(vendorPhoneNumber)) {
            showAlert("Enter a valid 10-digit mobile number");
            return;
        }

        // Account number validation (6-25 digits)
        const accountRegex = /^[0-9]{6,25}$/;
        if (!accountRegex.test(accountNumber)) {
            showAlert("Enter a valid bank account number (6-25 digits)");
            return;
        }

        // IFSC validation (4 letters + 0 + 6 alphanumeric)
        const ifscRegex = /^[A-Za-z]{4}0[A-Za-z0-9]{6}$/;
        if (!ifsc) {
            showAlert("Enter a valid IFSC code");
            return;
        }

        navigation.navigate('ExecutiveDetails', {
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
        });
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: '#f6f4f3' }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
        >
            <ScrollView
                contentContainerStyle={{ paddingBottom: 40 }}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    <View style={styles.container}>
                        {/* Bottom Alert */}
                        {alertMessage ? (
                            <Animated.View style={[styles.alertContainer, { bottom: alertAnim }]}>
                                <Text style={styles.alertText}>{alertMessage}</Text>
                            </Animated.View>
                        ) : null}

                        <Image
                            source={require('../../assets/quick/logoqr.png')}
                            style={styles.logo}
                            resizeMode="contain"
                        />

                        <Text style={styles.title}>BUSINESS KYC</Text>

                        <Animatable.Text animation="fadeInLeft" style={styles.heading}>
                            Vendor Bank Details
                        </Animatable.Text>

                        <FloatingLabelInput
                            label="Account Holder Name"
                            value={accountHolder}
                            onChangeText={setAccountHolder}
                        />

                        <FloatingLabelInput
                            label="Registered Mobile Number"
                            value={vendorPhoneNumber}
                            onChangeText={(text) => {
                                const cleaned = text.replace(/[^0-9]/g, '');
                                setVendorPhoneNumber(cleaned.slice(0, 10));
                            }}
                            keyboardType="number-pad"
                            maxLength={10}
                        />

                        <FloatingLabelInput
                            label="Bank Name"
                            value={bankName}
                            onChangeText={setBankName}
                        />

                        <FloatingLabelInput
                            label="Bank Account Number"
                            value={accountNumber}
                            onChangeText={(text) => {
                                const cleaned = text.replace(/[^0-9]/g, '');
                                setAccountNumber(cleaned.slice(0, 25));
                            }}
                            keyboardType="number-pad"
                            maxLength={25}
                        />

                        <FloatingLabelInput
                            label="IFSC Code"
                            value={ifsc}
                            onChangeText={setIfsc}
                        />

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
                    </View>
                </TouchableWithoutFeedback>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

export default VendorBankDetails;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f6f4f3",
        padding: 20,
        marginTop: 20
    },
    logo: {
        width: 160,
        height: 80,
        alignSelf: 'center',
        marginBottom: 8,
        marginTop: 20
    },
    title: {
        fontSize: 18,
        textAlign: 'center',
        color: '#11437E',
        marginBottom: 20,
        fontFamily: 'DM Sans Regular',
    },
    heading: {
        fontSize: 17,
        marginBottom: 15,
        fontFamily: 'DM Sans Regular',
    },
    inputContainer: {
        borderWidth: 1,
        borderColor: "#b4b4b4ff",
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingTop: 14,
        marginVertical: 12,
        height: 55,
        justifyContent: "center",
    },
    input: {
        fontSize: 16,
        color: "#000",
        padding: 0,
        margin: 0,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
    },
    backButton: {
        // backgroundColor: ColorPath.purple,
        flex: 0.48,
        paddingVertical: 14,
        borderRadius: 50,
    },
    nextButton: {
        // backgroundColor: ColorPath.purple,
        flex: 0.48,
        paddingVertical: 14,
        borderRadius: 50,
    },
    backText: {
        color: '#fff',
        fontWeight: '500',
        textAlign: 'center',
    },
    nextText: {
        color: '#fff',
        fontWeight: '500',
        textAlign: 'center',
    },
    alertContainer: {
        position: 'absolute',
        left: 20,
        right: 20,
        backgroundColor: ColorPath.purple,
        padding: 12,
        borderRadius: 8,
        zIndex: 1000,
        elevation: 5,
        bottom: -80,
        alignItems: 'center',
    },
    alertText: {
        color: '#fff',
        fontWeight: '500',
        textAlign: 'center'
    },
});
























