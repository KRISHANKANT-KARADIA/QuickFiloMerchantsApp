import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Entypo from "react-native-vector-icons/Entypo";
import ColorPath from '../constant/ColorPath';



const CustomHeader = ({ title, showBack = false }) => {
    const navigation = useNavigation();

    return (
        <View style={styles.header}>
            {showBack && (
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backBtn}
                >

                    <Entypo name="chevron-thin-left" size={22} color="#4F3D56" />
                </TouchableOpacity>
            )}

            <TouchableOpacity onPress={() => navigation.goBack()}>
                <Text style={styles.headerText}>{title}</Text>
            </TouchableOpacity>
        </View>
    );
};

export default CustomHeader;

export const withHeader = (Component, title,showHeader = true) => {
    return function Wrapper(props) {
        return (
            <View style={{ flex: 1 }}>
                <CustomHeader title={title} showBack={true} />
                <Component {...props} />
            </View>
        );
    };
};

const styles = StyleSheet.create({
    header: {
        backgroundColor: ColorPath.white,
        // backgroundColor: 'transparent',

        width: '100%',
        paddingTop: 15,
        paddingBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center', // 🔑 helps in center
        paddingHorizontal: 10,
    },
    backBtn: {
        position: 'absolute',
        left: 10,
        flexDirection: "row",
        alignItems: "center",
    },
    headerText: {
        color: ColorPath.purple,
        fontSize: 18,
        fontWeight: '600',
        textAlign: 'center',
        fontFamily: "DM Sans Regular",
    },
    left: {
        width: 25,
        height: 28,
        marginRight: 5,
        tintColor: ColorPath.purple,
    },
});
