import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import InAppBrowser from 'react-native-inappbrowser-reborn';

const PrivacyPolicy = () => {
  const url = 'https://pamfincap.com/terms-and-conditions.php';

  useEffect(() => {
    const openLink = async () => {
      try {
        if (await InAppBrowser.isAvailable()) {
          await InAppBrowser.open(url, {
            dismissButtonStyle: 'close',
            preferredBarTintColor: '#6200EE',
            preferredControlTintColor: 'white',
            showTitle: true,
            enableUrlBarHiding: true,
            enableDefaultShare: true,
          });
        } else {
          Linking.openURL(url);
        }
      } catch (error) {
        console.error(error);
      }
    };
    openLink();
  }, []);

  return <View style={styles.container} />;
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
});

export default PrivacyPolicy;
