import React, { useRef, useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Animated,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import LinearGradient from "react-native-linear-gradient";
import ColorPath from "../constant/ColorPath";

const { height } = Dimensions.get("window");

const QrCardScreen = () => {
  const scrollY = useRef(new Animated.Value(0)).current;
  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVendor = async () => {
      try {
        setLoading(true);

        const token = await AsyncStorage.getItem("authToken");
        if (!token) {
          console.log("No auth token found");
          setLoading(false);
          return;
        }

        const res = await fetch(
          "https://api.pamit.in/api/v1/vendor/get-vendor-details",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (data.success && data.vendor) {
          const v = data.vendor;
          let qrUrl = v.qrcodeurl;

          if (qrUrl && !qrUrl.startsWith("http")) {
            qrUrl = "https://" + qrUrl.replace(/^\/+/, "");
          }

          setVendor({ ...v, qrcodeurl: qrUrl });
        }
      } catch (error) {
        console.log("Fetch vendor error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVendor();
  }, []);

  if (loading) {
    return (
      <View style={styles.loaderBox}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  return (
    <LinearGradient
      colors={["#07C0F6", "#90F5B9", "#CBF6A7"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0.5 }}
      style={styles.container}
    >
      {/* QR Section */}
      <View style={styles.qrBox}>
        <Text style={styles.qrTitle}>SCAN HERE TO PAY</Text>

        <Image
          source={
            vendor?.qrcodeurl
              ? { uri: vendor.qrcodeurl }
              : require("../assets/images-marchent/qrcode.png")
          }
          style={styles.qrImage}
          onError={(e) => console.log("QR load error:", e.nativeEvent)}
        />

        <Text style={styles.merchantName}>
          {vendor?.shop_name || "DDM Store"}
        </Text>
        <Text style={styles.mobileNumber}>
          +91 {vendor?.mobile || "0000000000"}
        </Text>
      </View>

      {/* Scrollable Content */}
      <Animated.ScrollView
        style={[
          styles.scrollContainer,
          {
            transform: [
              {
                translateY: scrollY.interpolate({
                  inputRange: [0, 300],
                  outputRange: [height * 0.2, 0],
                  extrapolate: "clamp",
                }),
              },
            ],
          },
        ]}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
      >
        <View style={styles.cardBox}>
          {/* <Text style={styles.cardTitle}>PAM Fincap Pvt. Ltd.</Text> */}
          <Text style={styles.cardSub}>
            {vendor?.shop_name || "Martonline Store"}
          </Text>

          <View style={styles.googlePlaySection}>
            <Image
              source={require("../assets/quick/logoqr.png")}
              style={styles.playStoreImage}
            />
            {/* <Text style={styles.playText}>DDM Pay Merchant</Text> */}
          </View>

          <Text style={styles.tollFree}>TOLL FREE : 18001800047</Text>

          <View style={{ height: 200 }} />
        </View>
      </Animated.ScrollView>
    </LinearGradient>
  );
};

export default QrCardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loaderBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0b0b45",
  },
  qrBox: { alignItems: "center", paddingVertical: 40 },
  qrTitle: { color: "#121111ff", fontSize: 18, marginBottom: 15, fontWeight: "600" },
  qrImage: { width: 300, height: 350, resizeMode: "contain", marginBottom: 20 },
  merchantName: { color: "#0c0c0cff", fontSize: 20, marginTop: 1, fontWeight: "bold" },
  mobileNumber: { color: "#151515ff", fontSize: 16, marginTop: 5, fontWeight: "700" },
  scrollContainer: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0 },
  cardBox: {
    backgroundColor: "#ffffffff",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
    marginTop: height * 0.45,
    elevation: 10,
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    borderWidth: 3,
    borderColor: ColorPath.greent,
  },
  cardTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  cardSub: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  googlePlaySection: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    justifyContent: "center",
  },
  playStoreImage: { width: '100%', height: 80, resizeMode: "contain", },
  playText: { fontSize: 12, fontWeight: "500", textAlign: "center", color: "#000" },
  tollFree: { textAlign: "center", fontWeight: "bold", color: "#0b0b45", fontSize: 18, marginVertical: 15, marginBottom: 50 },
});
