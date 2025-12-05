// screens/OnboardingScreen.js
import React, { useRef, useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Swiper from "react-native-swiper";
import ColorPath from "../constant/ColorPath";

const slides = [
    {
        id: 1,
        image: require("../assets/login/Facetim.png"),
        title: "Hi, Welcome Back! 👋",
        subtitle: "Get all your loved foods in one place, just order and relax.",
    },
    {
        id: 2,
        image: require("../assets/login/Facetime1.png"),
        title: "All your favorites",
        subtitle: "Super quick delivery at your doorstep anytime, anywhere.",
    },
    {
        id: 3,
        image: require("../assets/login/Facetime2.png"),
        title: "Easy to Go PayAaramse",
        subtitle: "Multiple payment methods for a smooth checkout.",
    },
];

const OnboardingScreen = ({ navigation }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const swiperRef = useRef(null);

    const handleNext = () => {
        if (activeIndex === slides.length - 1) {
            navigation.replace("Login");
        } else {
            swiperRef.current.scrollBy(1); // 👉 next slide
        }
    };

    return (
        <View style={styles.container}>
            <Swiper
                ref={swiperRef}
                loop={false}
                dotStyle={styles.dot}
                activeDotStyle={styles.activeDot}
                onIndexChanged={(index) => setActiveIndex(index)}
            >
                {slides.map((item) => (
                    <View key={item.id} style={styles.slide}>
                        <LinearGradient style={styles.backgroundColorImg} colors={['#2e2329ff', '#4a3842da']}>
                            <Image source={item.image} style={styles.image} resizeMode="contain" />
                        </LinearGradient>
                        <Text style={styles.title}>{item.title}</Text>
                        <Text style={styles.subtitle}>{item.subtitle}</Text>
                    </View>
                ))}
            </Swiper>

            {/* Bottom Buttons */}
            <View style={styles.bottomContainer}>
                <TouchableOpacity style={styles.button} onPress={handleNext}>
                    <Text style={styles.buttonText}>
                        {activeIndex === slides.length - 1 ? "Get Started" : "    Next     "}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => navigation.replace("Login")}>
                    <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff" },
    slide: {
        // flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 0,
    },
    backgroundColorImg: {
        backgroundColor: "#4F3D56",
        borderBottomRightRadius: 600,
        width: "100%",
        marginBottom: 40,
    },
    image: {
        width: "100%", height: 550,
    },
    title: { fontSize: 25, fontWeight: "600", color: "#4F3D56", marginBottom: 10, fontFamily: 'DM Sans Regular', },
    subtitle: { fontSize: 14, textAlign: "center", color: "#555", marginBottom: 30, fontFamily: 'DM Sans Regular', },
    bottomContainer: {
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 30,
    },
    button: {
        backgroundColor: "#4F3D56",
        paddingVertical: 14,
        paddingHorizontal: 140,
        borderRadius: 10,
        marginBottom: 15,
    },
    buttonText: { color: "#fff", fontSize: 16, fontWeight: "600", fontFamily: 'DM Sans Regular', },
    skipText: { fontSize: 14, color: "#999", fontFamily: 'DM Sans Regular', },
    dot: { backgroundColor: "#ddd", width: 8, height: 8, borderRadius: 4, margin: 4 },
    activeDot: {
        backgroundColor: "#4F3D56",
        width: 8,
        height: 8,
        borderRadius: 4,
        margin: 4,

    },
});
