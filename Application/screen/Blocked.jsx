import React, { useRef } from 'react';
import {
  View, Text, StyleSheet, Image, TouchableOpacity, SafeAreaView, BackHandler, Linking,
  Pressable,
  Animated,
} from 'react-native';

const Blocked = ({ navigation }) => {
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

  return (
    <SafeAreaView style={styles.container}>

      {/* <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backArrow}>←</Text>
      </TouchableOpacity> */}


      <View style={styles.imageContainer}>
        <Image
          source={require('../assets/images/blocked.png')}
          style={styles.ambulanceImage}
          resizeMode="contain"
        />
      </View>


      <Text style={styles.title}>Blocked</Text>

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

export default Blocked;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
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
    fontWeight: '900',
    color: '#fc0606ff',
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
    textAlign: 'justify',
    paddingHorizontal: 8,
    marginBottom: 40,
  },
  primaryButton: {
    backgroundColor: '#4F3D56',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 40
  },
  primaryButtonText: {
    color: '#ffffffff',
    fontWeight: '600',
    fontSize: 16,
  },
  cancelText: {
    color: '#4F3D56',
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.9,
    textDecorationLine: 'underline',
    fontWeight: '700',
    letterSpacing: 1,
  },
});
