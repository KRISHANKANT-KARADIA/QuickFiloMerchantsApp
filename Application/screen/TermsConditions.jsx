// TermsConditions.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import ColorPath from '../constant/ColorPath';
const TermsConditions = () => {
    const navigation = useNavigation();

    return (
        <View style={styles.container}>


            {/* Content */}
            <ScrollView contentContainerStyle={styles.contentContainer}>
                <View style={styles.card}>
                    <Text style={styles.title}>PayAaramSe Customer{"\n"}Terms and Conditions</Text>

                    <Text style={styles.subtitle}>Personal Information</Text>

                    <Text style={styles.text}>
                        PayAaramSe is a trademark of SDAL Mart Pvt. Ltd. (hereinafter the “Company”) a company incorporated under the Companies Act 2013 with its registered office at E-66 Bhagat Singh Marg C-Scheme Jaipur 302001 (Raj.).
                    </Text>

                    <Text style={styles.text}>
                        It is strongly recommended that you read and understand these ‘Terms of Use/ Terms and Conditions’ carefully as by accessing this site or any of Mart’Online’s or it’s brand mobile applications (hereinafter the “Marketplace”) you agree to be bound by the same and acknowledge that it constitutes an agreement between you and the Company (hereinafter the “User Agreement”). If you do not agree with this User Agreement you should not use or access the Marketplace for any purpose whatsoever.
                    </Text>

                    <Text style={styles.text}>
                        This document is published in accordance with the provisions of Rule 3 of the Information Technology (Intermediaries Guidelines) Rules 2011. The User Agreement may be updated from time to time by the Company without notice. It is therefore strongly recommended that you review the User Agreement as available on the Marketplace each time you access and/or use the Marketplace.
                    </Text>

                    <Text style={styles.text}>
                        The terms ‘visitor(s)’ ‘user(s)’ Customer(s) Consumer(s) ‘you’ hereunder refer to the person visiting accessing browsing through and/or using the Marketplace at any point in time. Should you have any clarifications regarding the Terms of Use please do not hesitate to contact us at support@online.in.
                    </Text>

                </View>
            </ScrollView>
        </View>
    );
};

export default TermsConditions;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f6f4f3",
    },
    contentContainer: {
        padding: 16,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 16,
        color: '#333',
        fontFamily: 'DM Sans Regular',
    },
    subtitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#000000ff',
        marginBottom: 10,
        fontFamily: 'DM Sans Regular',
    },
    text: {
        fontSize: 14.5,
        color: '#6c6c6cff',
        lineHeight: 22,
        marginBottom: 12,
        fontFamily: 'DM Sans Regular',
    },
});
