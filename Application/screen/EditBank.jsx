import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Image, KeyboardAvoidingView, Platform, } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ColorPath from '../constant/ColorPath';


const EditBank = () => {
    const navigation = useNavigation();
    const [bankName, setBankName] = useState('');
    const [fullName, setFullName] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [ifscCode, setIfscCode] = useState('');

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
        >

            <View style={styles.container}>

                {/* Input Cards */}
                <View style={styles.card}>
                    <Text style={styles.label}>Bank Name</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Bank Name"
                        value={bankName}
                        onChangeText={setBankName}
                        placeholderTextColor="gray"
                    />
                </View>

                <View style={styles.card}>
                    <Text style={styles.label}>Banking Full Name</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Banking Full Name"
                        value={fullName}
                        onChangeText={setFullName}
                        placeholderTextColor="gray"
                    />
                </View>

                <View style={styles.card}>
                    <Text style={styles.label}>Account Number</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Account Number"
                        value={accountNumber}
                        onChangeText={setAccountNumber}
                        placeholderTextColor="gray"
                        keyboardType="number-pad"
                    />
                </View>






                <View style={styles.card}>
                    <Text style={styles.label}>Bank IFSC</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Bank IFSC"
                        value={ifscCode}
                        onChangeText={setIfscCode}
                        placeholderTextColor="gray"
                    />
                </View>

                {/* Save Button */}
                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>Save Details</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
};

export default EditBank;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 20,
        paddingTop: 0,
    },
    card: {
        backgroundColor: '#F4F0EF',
        borderRadius: 5,
        padding: 12,
        marginTop: 20,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        fontFamily: 'DM Sans Regular',
    },
    label: {
        // fontWeight: 'bold',
        marginBottom: 6,
        color: '#000',
        fontSize: 15,
        fontFamily: 'DM Sans Regular',
    },
    input: {
        fontSize: 14,
        color: '#000',
        paddingVertical: 4,
        fontFamily: 'DM Sans Regular',
    },
    button: {
        marginTop: 40,
        backgroundColor: ColorPath.purple,
        paddingVertical: 15,
        borderRadius: 40,
        alignItems: 'center',
        fontFamily: 'DM Sans Regular',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        fontFamily: 'DM Sans Regular',
    },
});

