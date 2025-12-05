import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Linking,
  Modal,
} from "react-native";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import ColorPath from "../constant/ColorPath";
import InAppBrowser from "react-native-inappbrowser-reborn";

const Profiles = () => {
  const navigation = useNavigation();

  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalContent, setModalContent] = useState("");

  // Fetch vendor details
  const fetchVendorDetails = async () => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem("authToken");
      if (!token) {
        console.warn("No auth token found");
        return;
      }

      const { data } = await axios.get(
        "https://api.pamit.in/api/v1/vendor/get-vendor-details",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setVendor(data);
    } catch (err) {
      console.error("Error fetching vendor details:", err?.response || err);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchVendorDetails();
    }, [])
  );

  // Handle menu item press
  const handlePress = async (item) => {
    if (["Privacy Policy", "Terms & Condition", "FAQ"].includes(item.title)) {
      setModalTitle(item.title);
      setModalContent(
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed at justo vitae nulla elementum gravida. Integer dictum viverra justo, sit amet aliquet est feugiat sed. Nulla facilisi. Fusce fermentum nisi nec elit feugiat facilisis. Donec quis velit mi. In hac habitasse platea dictumst. Vivamus ac quam vitae justo vehicula aliquam vel ut erat."
      );
      setModalVisible(true);
      return;
    }

    if (item.url) {
      try {
        if (await InAppBrowser.isAvailable()) {
          await InAppBrowser.open(item.url, {
            dismissButtonStyle: "close",
            preferredBarTintColor: "#6200EE",
            preferredControlTintColor: "white",
            showTitle: true,
            enableUrlBarHiding: true,
            enableDefaultShare: true,
          });
        } else {
          Linking.openURL(item.url);
        }
      } catch (error) {
        console.error(error);
      }
    } else if (item.route) {
      navigation.navigate(item.route);
    }
  };

  const menuItems = [
    { title: "Privacy Policy" },
    { title: "Terms & Condition" },
    { title: "FAQ" },
    { title: "Support", route: "VendorSupport" },
    { title: "Category Update", route: "UpdateBusinessCategory" },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={["#07C0F6", "#90F5B9", "#CBF6A7"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.header_row}>
          <Image
            source={
              vendor?.vendor?.shopimage_url
                ? { uri: vendor.vendor.shopimage_url }
                : require("../assets/images-marchent/sos.png")
            }
            style={styles.noimg}
          />
          <View>
            <Text style={styles.name}>
              {vendor?.vendor?.name || "Vendor Name"}
            </Text>
            <Text style={styles.phone}>
              {vendor?.vendor?.mobile || "+91 XXXXXXXX"}
            </Text>
            <Text style={styles.email}>
              {vendor?.vendor?.email || "Email Here"}
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* Menu Section */}
      {loading ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color={ColorPath.purple} />
        </View>
      ) : (
        <ScrollView style={styles.menuContainer}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Profile</Text>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.listItem}
                onPress={() => handlePress(item)}
              >
                <View style={styles.listRow}>
                  <Ionicons
                    name="document-text-outline"
                    size={22}
                    color="#4F3D56"
                    style={{ marginRight: 10 }}
                  />
                  <Text style={styles.listText}>{item.title}</Text>
                </View>

                <Image
                  source={require("../assets/img/arrow-right.png")}
                  style={{ width: 18, height: 18, tintColor: ColorPath.greent }}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            ))}

            {/* Logout Button */}
            <TouchableOpacity
              style={styles.button}
              onPress={async () => {
                try {
                  await AsyncStorage.clear();
                  navigation.reset({ index: 0, routes: [{ name: "Login" }] });
                } catch (e) {
                  console.error("Error clearing app data.", e);
                }
              }}
            >
              <LinearGradient
                colors={["#07C0F6", "#90F5B9", "#CBF6A7"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>Logout</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}

      {/* Popup Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>{modalTitle}</Text>
            <ScrollView style={{ maxHeight: 300 }}>
              <Text style={styles.modalText}>{modalContent}</Text>
            </ScrollView>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <LinearGradient
                colors={["#07C0F6", "#90F5B9", "#CBF6A7"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.closeButtonGradient}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ffffffff" },
  header: {
    padding: 25,
    borderBottomRightRadius: 350,
  },
  header_row: { flexDirection: "row", alignItems: "center", marginBottom: 0 },
  noimg: {
    width: 80,
    height: 80,
    marginRight: 12,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#fff",
  },
  name: { color: "#000", fontWeight: "600", fontSize: 22 },
  phone: { color: "#000", marginTop: 3 },
  email: { color: "#000", fontSize: 14 },
  menuContainer: { marginTop: 10 },
  card: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 15,
    shadowColor: "#000",
    margin: 15,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
    borderWidth: 2,
    borderColor: ColorPath.greent,
  },
  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: "#f2faffff",
    marginVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: ColorPath.greent,
    elevation: 1,
  },
  listRow: { flexDirection: "row", alignItems: "center" },
  listText: { fontWeight: "600", fontSize: 16, color: "#333" },
  button: { marginTop: 30, borderRadius: 30, overflow: "hidden", elevation: 4 },
  buttonGradient: {
    paddingVertical: 15,
    alignItems: "center",
    borderRadius: 30,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 15,
    color: "#222",
    marginLeft: 8,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#000",
    marginBottom: 10,
  },
  modalText: {
    fontSize: 15,
    color: "#333",
    lineHeight: 22,
  },
  closeButton: { marginTop: 20, borderRadius: 30, overflow: "hidden" },
  closeButtonGradient: {
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 30,
  },
  closeButtonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});

export default Profiles;
