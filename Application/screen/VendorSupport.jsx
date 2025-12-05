import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Linking,
    Image,
  SafeAreaView,
  ScrollView,
  Alert,
  ActivityIndicator
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ColorPath from '../constant/ColorPath';
const VendorSupport = () => {
    const navigation = useNavigation();

    const handlePhonePress = () => {
        Linking.openURL('tel:9251836248');
    };

    const handleWhatsAppPress = () => {
        const phoneNumber = '9251836248';
        const message = 'Hello, I need support';
        Linking.openURL(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`);
    };

    return (
        <View style={styles.container}>
 <View style={styles.headerContainer}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Image
              source={require('../assets/img/back-arrow.png')}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>
            Vendor Support
          </Text>
          <View style={styles.rightPlaceholder} />
        </View>

            {/* Phone Button    asstes/img/phone-call.png*/}
            <TouchableOpacity style={styles.button} onPress={handlePhonePress}>
                <Image
                    source={require('../assets/img/phone-call.png')}
                    style={styles.icon}
                />
                <Text style={styles.buttonText}>9251836248</Text>
            </TouchableOpacity>

            {/* WhatsApp Button */}
            <TouchableOpacity style={styles.button} onPress={handleWhatsAppPress}>
                <Image

                 source={require('../assets/img/message-circle-question-mark.png')}
                    // source={require('../asstes/img/message-circle-question-mark.png')}
                    style={styles.icon}
                />
                <Text style={styles.buttonText}>Chat with us</Text>
            </TouchableOpacity>
        </View>
    );
};

export default VendorSupport;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f6f4f3",
        
    },

    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: "center",
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 25,
        padding: 15,
        marginTop: 20,
       marginLeft:20,
       marginRight:20,
        backgroundColor: "white",
        fontFamily: 'DM Sans Regular',
    },
    icon: {
        width: 22,
        height: 22,
        marginRight: 10,
        resizeMode: 'contain',
        fontFamily: 'DM Sans Regular',
    },
    buttonText: {
        fontSize: 16,
        color: '#000',
        fontFamily: 'DM Sans Regular',
    },
      headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
   paddingTop:30,paddingBottom:20,
    paddingHorizontal: 15,
    paddingBottom:10,
    backgroundColor: '#fff',
  
  },
  backButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  backIcon: { width: 24, height: 24 },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '600', color: '#171515ff' },
  rightPlaceholder: { width: 40 },
  headerText: { fontSize: 16, fontWeight: 'bold', marginBottom: 20, color: '#000', marginHorizontal: 15 ,marginTop:10},
});
