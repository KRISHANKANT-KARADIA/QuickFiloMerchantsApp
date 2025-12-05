import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  TouchableOpacity,
} from 'react-native';

const { width } = Dimensions.get('window');

const ResponsiveAlert = () => {
  const [alertMessage, setAlertMessage] = useState('');
  const [alertAnim] = useState(new Animated.Value(-100)); // start hidden
  const [timeoutId, setTimeoutId] = useState(null);

  // Show alert when trigger changes
  useEffect(() => {
    if (showAlertTrigger) {
      const message = `Please upload all required documents.`;
      setAlertMessage(message);

      // Slide up
      Animated.timing(alertAnim, {
        toValue: 20, // visible position
        duration: 300,
        useNativeDriver: false,
      }).start();

      // Auto-hide after 3s
      const id = setTimeout(() => {
        Animated.timing(alertAnim, {
          toValue: -100, // slide back down
          duration: 300,
          useNativeDriver: false,
        }).start(() => setAlertMessage(''));
      }, 3000);

      setTimeoutId(id);
    }

    // Cleanup
    return () => timeoutId && clearTimeout(timeoutId);
  }, [showAlertTrigger]);

  if (!alertMessage) return null; // don't render if no message

  return (
    <Animated.View style={[styles.alertContainer, { bottom: alertAnim }]}>
      <Text style={styles.alertText}>{alertMessage}</Text>
    </Animated.View>
  );
};

export default ResponsiveAlert;

const styles = StyleSheet.create({
  alertContainer: {
    position: 'absolute',
    left: 20,
    right: 20,
    backgroundColor: '#B00020', // red alert color
    padding: 14,
    borderRadius: 10,
    zIndex: 1000,
    elevation: 5,
    alignItems: 'center',
  },
  alertText: {
    color: '#fff',
    fontWeight: '600',
    textAlign: 'center',
  },
});
