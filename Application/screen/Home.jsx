import React, { useRef, useState, useEffect, useCallback } from "react";
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import {
  StyleSheet,
  View,
  Text,
  Dimensions,
  Image,
  TouchableOpacity,
  ScrollView
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import ColorPath from '../constant/ColorPath';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const { width } = Dimensions.get("window");
const dummyImage = require('../assets/images/car.png'); // fallback image

export default function Home() {
  const navigation = useNavigation();

  const [selectedIndex, setSelectedIndex] = useState(null);
  const [vendor, setVendor] = useState(null);
  const [totalLimit, setTotalLimit] = useState(0);
  const [availLimit, setAvailLimit] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setSelectedIndex(null);
    }, [])
  );

  useEffect(() => {
    (async () => {
      try {
        const token = await AsyncStorage.getItem('authToken');
        if (!token) return;

        const res = await axios.get(
          'https://api.pamit.in/api/v1/vendor/get-vendor-details',
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (res.data.success && res.data.vendor) {
          console.log("Vendor Data ===>", res.data.vendor.vendorLimit);
          setTotalLimit(res.data.vendor.vendorLimit.total_limit)
          setAvailLimit(res.data.vendor.vendorLimit.available_limit)
          setVendor(res.data.vendor);
        }
      } catch (err) {
        console.error("Vendor fetch error:", err.message);
        setVendor({
          name: "Vendor Name",
          shop_name: "Shop Name",
          shop_image: null,
          vendorLimit: { total_wallet_amount: 0 },
        });
      }
    })();
  }, []);

  // Quick items
  const quickItems = [
    { title: "Order Details", icon: require('../assets/img/order.png'), screen: "OrderDashboard" },
    { title: "Profile", icon: require('../assets/img/profile_v.png'), screen: "Profiles" },
    { title: "Wallet", icon: require('../assets/img/wallet.png'), screen: "WalletSummary" },
    { title: "EMI Calculator", icon: require('../assets/img/cashless.png'), screen: "EmiCalculator" },
    { title: "Help", icon: require('../assets/img/help.png'), screen: "VendorSupport" },
    { title: "Earning", icon: require('../assets/img/earning.png'), screen: "EarningScreen" },
  ];

  const getVendorImage = () => {
    const imageUrl =
      vendor?.shop_image ||
      vendor?.shopimage_url ||
      vendor?.image ||
      vendor?.shopImage ||
      null;

    if (!imageUrl) return dummyImage;

    const validUrl = imageUrl.startsWith("http")
      ? imageUrl
      : `https://api.pamit.in/${imageUrl}`;

    return { uri: validUrl };
  };

  return (
    <View style={styles.safe}>

      {/* 🌈 Simplified Static Header */}
      <View style={styles.headerContainer}>
        <LinearGradient
          colors={['#07C0F6', '#07C0F6', '#CBF6A7']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerBackground}
        />
        <View style={styles.headerContent}>
          <View style={styles.tempRight}>
            <View style={styles.noimg_main}>
              <Image source={getVendorImage()} style={styles.noimg} />
            </View>
          </View>
          <View>
            <Text style={styles.shopText}>{vendor?.shop_name || "Shop Name"}</Text>
            <Text style={styles.vendorText}>{vendor?.name || "Vendor Name"} </Text>
          </View>

        </View>
      </View>






      {/* 🧾 Scroll Content */}
      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingTop: 130 }]}
        showsVerticalScrollIndicator={false}
      >

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: 15,
          }}
        >
          {/* Total Limit */}
          <TouchableOpacity style={[styles.button, { width: "44%" }]}>
            <LinearGradient
              colors={["#07C0F6", "#07C0F6"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[
                StyleSheet.absoluteFillObject,
                { borderTopRightRadius: 40, borderBottomRightRadius: 40, },
              ]}
            />
            <Text style={styles.buttonText}>Total Limit : ₹{totalLimit}</Text>
          </TouchableOpacity>

          {/* Avail Limit */}
          <TouchableOpacity style={[styles.button, { width: "44%" }]}>
            <LinearGradient
              colors={["#07C0F6", "#07C0F6"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[StyleSheet.absoluteFillObject, { borderTopLeftRadius: 40, borderBottomLeftRadius: 40, },
              ]}
            />
            <Text style={styles.buttonText}>Avail. Limit : ₹{availLimit}</Text>
          </TouchableOpacity>
        </View>


        {/* <View style={{ paddingHorizontal: 15 }}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>All Profiles</Text>
            <View style={styles.quickGrid}>
              {quickItems.map((item, i) => {
                const isActive = selectedIndex === i;
                const title =
                  item.title === "Earning"
                    ? `Earning \n ₹${vendor?.vendorLimit?.total_wallet_amount || 0}`
                    : item.title;

                return (
                  <TouchableOpacity
                    key={i}
                    style={[styles.quickItem, isActive && { backgroundColor: ColorPath.greentt, color: '#000' }]}
                    onPress={() => {
                      if (item.title !== "Earning") {
                        setSelectedIndex(i);
                        navigation.navigate(item.screen);
                      }
                    }}
                  >
                    <Image
                      source={item.icon}
                      style={{
                        width: 60,
                        height: 60,
                        resizeMode: "contain",
                      }}
                    />
                    <Text style={[styles.quickText, isActive && { color: "#fff" }]}>{title}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View> */}





        <View style={{ paddingHorizontal: 15 }}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>All Profiles</Text>

            <View style={styles.quickGrid}>
              {quickItems.map((item, i) => {
                const isActive = selectedIndex === i;
                const title =
                  item.title === "Earning"
                    ? `Earning \n ₹${vendor?.vendorLimit?.total_wallet_amount || 0}`
                    : item.title;

                return (
                  <TouchableOpacity
                    key={i}
                    activeOpacity={0.8}
                    onPress={() => {
                      if (item.title !== "Earning") {
                        setSelectedIndex(i);
                        navigation.navigate(item.screen);
                      }
                    }}
                    style={{ width: "47%", marginBottom: 16 }}
                  >

                    {isActive ? (
                      // 🟢 Active state with Gradient
                      <LinearGradient
                        colors={['#07C0F6', '#07C0F6', '#CBF6A7']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.quickItemGradient}
                      >
                        <Image
                          source={item.icon}
                          style={{ width: 60, height: 60, resizeMode: "contain" }}
                        />
                        <Text style={[styles.quickText, { color: "#fff" }]}>{title}</Text>
                      </LinearGradient>
                    ) : (
                      // 🔵 Normal (Inactive) state
                      <View style={[styles.quickItem, { backgroundColor: '#f2faffff' }]}>
                        <Image
                          source={item.icon}
                          style={{ width: 60, height: 60, resizeMode: "contain" }}
                        />
                        <Text style={styles.quickText}>{title}</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>




      </ScrollView>


    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#ffffffff" },

  // 🌈 Static Header Styles
  headerContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 11,
  },
  headerBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 120,
    // borderBottomLeftRadius: 50,
    // borderBottomRightRadius: 50,
    borderBottomRightRadius: 350,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 15,
  },
  shopText: {
    fontSize: 25,
    fontWeight: "800",
    color: "white",
    lineHeight: 34,
    marginLeft: 8

  },
  vendorText: {
    fontSize: 18,
    color: "white",
    fontWeight: "400",
    marginLeft: 8
  },
  tempRight: { alignItems: "flex-end" },
  noimg_main: {
    width: 90,
    height: 90,
    borderRadius: 50,
    overflow: "hidden",
    backgroundColor: "#ddd",
    borderWidth: 2,
    borderColor: "white",
    elevation: 6,
  },
  noimg: { width: "100%", height: "100%", resizeMode: "cover" },

  scrollContent: { paddingBottom: 20 },



  card: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 18,
    shadowColor: ColorPath.greent,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
    borderWidth: 1,
    borderColor: ColorPath.greent,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 25,
    color: "#222",
    fontFamily: "DM Sans Regular",
  },
  quickGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  quickItem: {
    borderRadius: 16,
    height: 150, // ✅ fixed equal height
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
    borderWidth: 1,
    borderColor: ColorPath.greent,
    paddingVertical: 15,
  },
  quickItemGradient: {
    borderRadius: 16,
    height: 150, // ✅ same height for gradient box
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
    borderWidth: 1,
    borderColor: ColorPath.greent,
    paddingVertical: 15,
  },
  quickText: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "600",
    color: "#4F3D56",
    textAlign: "center",
    fontFamily: "DM Sans Regular",
  },






  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'DM Sans Regular',
    letterSpacing: 0.5
  },

  button: {
    paddingVertical: 10,
    alignItems: "center",
    overflow: "hidden", // Important for gradient clipping
  },


});
