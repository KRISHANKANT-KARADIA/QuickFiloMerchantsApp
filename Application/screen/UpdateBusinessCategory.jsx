import React, { useEffect, useState, useCallback } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Dimensions,
    Image,
    Alert,
    ActivityIndicator
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import ColorPath from "../constant/ColorPath";
import Toast from 'react-native-toast-message';
import { useNavigation } from '@react-navigation/native';

const numColumns = 3;
const screenWidth = Dimensions.get("window").width;
const boxSize = (screenWidth - 60) / numColumns;

const checkIcon = require('../assets/img/check.png'); 

const UpdateBusinessCategory = () => {
    const navigation = useNavigation();
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true); 
    const [submitLoading, setSubmitLoading] = useState(false); 
    const [authToken, setAuthToken] = useState(null);
    const [selectedCategories, setSelectedCategories] = useState([]);

    // Fetch categories from API
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const token = await AsyncStorage.getItem('authToken');
                if (!token) {
                    Alert.alert("Error", "No auth token found. Please login again.");
                    setLoading(false);
                    return;
                }
                setAuthToken(token);

                const res = await axios.get('https://api.pamit.in/api/v1/vendor/categories', {
                    headers: { Authorization: `Bearer ${token}` }
                });

                if (res.data.success) {
                    const mappedCategories = res.data.data.map(item => ({
                        id: item._id,
                        title: item.name,
                        image: `https://api.pamit.in${item.image}`
                    }));
                    setCategories(mappedCategories);
                } else {
                    Alert.alert("Error", res.data.message || "Failed to fetch categories");
                }
            } catch (error) {
                console.error("Fetch Categories Error:", error.message);
                Alert.alert("Error", "Something went wrong while fetching categories");
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    const toggleCategory = useCallback((id) => {
        setSelectedCategories(prev => 
            prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
        );
    }, []);

    const renderItem = useCallback(({ item }) => {
        const isSelected = selectedCategories.includes(item.id);
        return (
            <TouchableOpacity
                activeOpacity={0.8}
                style={[styles.card, isSelected && styles.selectedCard]}
                onPress={() => toggleCategory(item.id)}
            >
                <Image source={{ uri: item.image }} style={styles.cardImage} resizeMode="contain" />
                <Text style={styles.cardText}>{item.title}</Text>
                {isSelected && <Image source={checkIcon} style={styles.checkIcon} />}
            </TouchableOpacity>
        );
    }, [selectedCategories, toggleCategory]);

    const handleUpdateNow = async () => {
        if (selectedCategories.length === 0) {
            Alert.alert("Validation Error", "Please select at least one category.");
            return;
        }

        setSubmitLoading(true); // Show loader during API call

        try {
            const vendorId = await AsyncStorage.getItem('vendorid');
            if (!vendorId) {
                Alert.alert("Error", "Vendor ID missing. Please login again.");
                setSubmitLoading(false);
                return;
            }

            const res = await axios.post(
                'https://api.pamit.in/api/v1/vendor/store/categories',
                { 
                    vendorid: vendorId,
                    categories: selectedCategories 
                },
                { headers: { Authorization: `Bearer ${authToken}` } }
            );

            console.log("Store Categories Response:", res.data);

            if (res.data.success) {
                Toast.show({
                    type: 'success',
                    text1: res.data.message || "Categories updated successfully.",
                    position: 'bottom',
                });

                // Navigate based on vendor_journey_status returned from API
                if(res.data.vendor_journey_status === "3"){
                    navigation.replace('BottomTabs');
                } else if(res.data.vendor_journey_status === "2"){
                    navigation.replace('BusinessCategory');
                } else {
                    navigation.replace('BusinessKYC');
                }
            } else {
                Alert.alert("Error", res.data.message || "Failed to update categories");
            }
        } catch (err) {
            console.error("Update Categories Error:", err.message);
            Alert.alert("Error", "Something went wrong while updating categories");
        } finally {
            setSubmitLoading(false); // Hide loader
        }
    };

    if (loading) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={ColorPath.purple} />
            </View>
        );
    }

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
            Update Business Category
          </Text>
          <View style={styles.rightPlaceholder} />
        </View>
          <View style={styles.containers}>
           
            <FlatList
                data={categories}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                numColumns={numColumns}
                contentContainerStyle={styles.grid}
                extraData={selectedCategories}
            />

            <TouchableOpacity 
                style={styles.button} 
                activeOpacity={0.9} 
                onPress={handleUpdateNow}
                disabled={submitLoading} 
            >
                {submitLoading ? (
                    <ActivityIndicator size="small" color="#fff" />
                ) : (
                    <Text style={styles.buttonText}>Update Now</Text>
                )}
            </TouchableOpacity>
            </View>
        </View>
    );
};

export default UpdateBusinessCategory;

const styles = StyleSheet.create({
    container: { flex: 1,  backgroundColor: "#f6f4f3",paddingBottom:40 },
    containers:{ flex: 1,  backgroundColor: "#f6f4f3" ,padding:10},
    heading: { fontSize: 22, fontWeight: "700", textAlign: "center", marginBottom: 20, color: "#222", textDecorationLine: "underline" },
    grid: { justifyContent: "center", paddingBottom: 20 },
    card: {
        width: boxSize,
        height: 150,
        borderRadius: 12,
        margin: 7,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        elevation: 3,
    },
    selectedCard: {
        borderWidth: 2,
        borderColor: ColorPath.purple,
    },
    cardImage: { width: 60, height: 60, marginBottom: 8 },
    cardText: { fontSize: 13, textAlign: "center", fontWeight: "600", color: "#333", paddingHorizontal: 7, fontFamily: 'DM Sans Regular' },
    checkIcon: {
        width: 24,
        height: 24,
        position: 'absolute',
        top: 8,
        right: 8,
    },
    button: { marginTop: 25, backgroundColor: ColorPath.purple, paddingVertical: 16, borderRadius: 50, alignItems: "center", marginBottom: 20, shadowColor: "#000", shadowOpacity: 0.15, shadowOffset: { width: 0, height: 3 }, elevation: 5 },
    buttonText: { color: "#fff", fontSize: 17, fontWeight: "700" },
      headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop:30,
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
