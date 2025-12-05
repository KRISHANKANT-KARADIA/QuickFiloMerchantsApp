import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ColorPath from '../constant/ColorPath';


const ComplainBox = () => {
    const navigation = useNavigation();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    return (
        <View style={styles.container}>
            {/* Title Input */}
            <View style={styles.inputBox}>
                <TextInput
                    placeholder="Title"
                    placeholderTextColor="#000"
                    value={title}
                    onChangeText={setTitle}
                    style={styles.input}
                />
            </View>

            {/* Description Input */}
            <View style={[styles.inputBox, { height: 120 }]}>
                <TextInput
                    placeholder="Write to your issue here.."
                    placeholderTextColor="#666"
                    value={description}
                    onChangeText={setDescription}
                    multiline
                    numberOfLines={4}
                    style={[styles.input, { textAlignVertical: 'top' }]}
                />
            </View>

            {/* Send Button */}
            <TouchableOpacity style={styles.sendButton}>
                <Text style={styles.sendText}>Send</Text>
            </TouchableOpacity>
        </View>
    );
};

export default ComplainBox;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 16,
    },
    inputBox: {
        backgroundColor: '#f3f0ef',
        borderRadius: 10,
        marginTop: 20,
        padding: 14,
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        fontFamily: 'DM Sans Regular',
    },
    input: {
        fontSize: 16,
        color: '#000',
        fontFamily: 'DM Sans Regular',
    },
    sendButton: {
        marginTop: 30,
        backgroundColor: ColorPath.purple,
        paddingVertical: 14,
        borderRadius: 50,
        alignItems: 'center',
        elevation: 4,
    },
    sendText: {
        color: '#fff',
        fontSize: 16,
        // fontWeight: 'bold',
        fontFamily: 'DM Sans Regular',
    },
});
