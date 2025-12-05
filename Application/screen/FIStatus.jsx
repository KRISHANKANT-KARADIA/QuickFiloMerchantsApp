import React, { useRef } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, SafeAreaView ,BackHandler, Linking,
  Pressable,
  Animated,} from 'react-native';

const FIStatus = ({ navigation, route }) => {
     const { status } = route.params || {};
    const scaleAnim = useRef(new Animated.Value(1)).current;
      // Function to handle press in (touch down)
  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95, // shrink slightly
      useNativeDriver: true,
    }).start();
  };

  // Function to handle press out (touch release)
  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1, // back to original size
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };
    const openDialer = () => {
    const phoneNumber = '9251836248';
    Linking.openURL(`tel:${phoneNumber}`);
  };

   let heading = '';
  let subheading = '';
  let message = '';

   if (status === 6) {
    heading = 'FI Verification Pending';
    subheading = 'Your financial verification is under review.';
    message = 'We are currently reviewing your financial information. Once it is approved , you will be able to activate your shop profile and start receiving customer orders.';
  } else if (status === 7) {
    heading = 'FI Verification Complete';
    subheading ='Your financial verification has been successfully completed.'
    message = 'Congratulations! Your financial verification is approved. You can now fully access your vendor account and start receiving customer orders.';
  }
  else if (status === 9) {
    heading = 'FI Verification Reject';
    subheading = 'Your financial verification was not approved.';
    message = 'Unfortunately, your financial verification could not be approved. Please review your documents or contact support to resolve the issue and activate your vendor account.';
  }  
  else {
    heading = 'FI Status Unknown';
    subheading = 'Please contact support for assistance.';
    message = '';
  }
  return (
    <SafeAreaView style={styles.container}>
     
      {/* <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backArrow}>←</Text>
      </TouchableOpacity> */}

  
      <View style={styles.imageContainer}>
        <Image
          source={require('../assets/images/graph.png')} 
          style={styles.ambulanceImage}
          resizeMode="contain"
        />
      </View>

     
      <Text style={styles.title}>{heading}</Text>
      <Text style={styles.subtitle}>
        {subheading}
      </Text>
        {message ? <Text style={styles.subheadingtitle}>{message}</Text> : null}

      {/* Buttons */}
      <Animated.View style={[styles.buttonContainer, { transform: [{ scale: scaleAnim }] }]}>
        <Pressable
          onPress={openDialer}
          onPressIn={onPressIn}
          onPressOut={onPressOut}
          style={styles.primaryButton}
        >
          <Text style={styles.primaryButtonText}>Connect with Vendor Support</Text>
        </Pressable>
      </Animated.View>

      <TouchableOpacity onPress={() => BackHandler.exitApp()}>
        <Text style={styles.cancelText}>Exit Now</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default FIStatus;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4F3D56', 
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 16,
  },
  backArrow: {
    fontSize: 24,
    color: '#fff',
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  ambulanceImage: {
    width: 180,
    height: 120,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 12,
  },
   subtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 12,
  },
  subheadingtitle: {
    fontSize: 15,
    color: '#fff',
    opacity: 0.9,
     fontWeight: '600',
    lineHeight: 22,
    textAlign:'justify',
    paddingHorizontal:8,
    marginBottom: 40,
  },
  primaryButton: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  primaryButtonText: {
    color: '#060606ff',
    fontWeight: '600',
    fontSize: 16,
  },
  cancelText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.9,
    textDecorationLine: 'underline',
    fontWeight: '700',
    letterSpacing: 1,
  },
});
