import React from 'react';
import { StyleSheet, Image } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Home from '../screen/Home';
import QRCode from '../screen/QRCode';
import Profiles from '../screen/Profiles';
import ColorPath from '../constant/ColorPath';
import LinearGradient from 'react-native-linear-gradient';

const Tab = createBottomTabNavigator();

const BottomNavigator = () => {


  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#000' }}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarLabelStyle: { fontSize: 12 },
          tabBarActiveTintColor: '#000',
          tabBarInactiveTintColor: '#666',
          tabBarStyle: {
            // height: 80,
            height: 70,
            paddingTop: 10,
            backgroundColor: ColorPath.purple,
          },

          tabBarBackground: () => (
            <LinearGradient
              colors={['#40d2ffff', '#90F5B9', '#CBF6A7']}
              start={{ x: 0, y: 1 }}
              end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFillObject}
            />
          ),
        }}
      >
        <Tab.Screen
          name="Home"
          component={Home}
          options={{
            tabBarIcon: ({ focused }) => (
              <Image
                source={require('../assets/img/home.png')}
                style={[styles.icon, { tintColor: focused ? '#000' : '#999' }]}
              />
            ),
          }}
        />

        <Tab.Screen
          name="QRCode"
          component={QRCode}
          options={{
            tabBarIcon: ({ focused }) => (
              <Image
                source={require('../assets/img/qrcode.png')}
                style={[styles.icon, { tintColor: focused ? '#000' : '#999' }]}
              />
            ),
          }}
        />

        <Tab.Screen
          name="Profiles"
          component={Profiles}
          options={{
            tabBarIcon: ({ focused }) => (
              <Image
                source={require('../assets/img/profile.png')}
                style={[styles.icon, { tintColor: focused ? '#000' : '#999' }]}
              />
            ),
          }}
        />
      </Tab.Navigator>
    </SafeAreaView>
  );
};

export default BottomNavigator;

const styles = StyleSheet.create({
  icon: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
});
