import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import ColorPath from '../constant/ColorPath';
const ShowBackButtom = ({ title, showBack = false }) => {
    const navigation = useNavigation();

    return (
        <View style={styles.header}>
            {showBack && (
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Image
                        source={require('../assets/img/chevron-left.png')}  // ✅ make sure this path is correct
                        style={styles.left}
                    />
                </TouchableOpacity>
            )}
            <Text style={styles.headerText}>{title}</Text>
        </View>
    );
};

export default ShowBackButtom;

const styles = StyleSheet.create({
    header: {
        backgroundColor: 'green',
        width: '100%',
        paddingTop: 50,
        paddingHorizontal: 20,
        paddingBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        marginLeft: 10, // space after back button
    },
    left: {
        width: 24,
        height: 24,
        tintColor: '#fff',
    },
});
