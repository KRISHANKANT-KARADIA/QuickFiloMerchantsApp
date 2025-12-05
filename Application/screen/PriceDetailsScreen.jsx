import React from "react";
import { View, Text, FlatList, StyleSheet, ScrollView } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import ColorPath from "../constant/ColorPath";

const data = Array.from({ length: 10 }, (_, i) => ({
    id: i.toString(),
    sno: i + 1,
    emi: `₹${(i + 1) * 1000}`,
    dueDate: `10-${i + 1}-2025`,
    status: i % 2 === 0 ? "Paid" : "Pending",
    penalty: `₹${i * 100}`,
}));

const PriceDetailsScreen = () => {
    const renderItem = ({ item }) => (
        <View style={styles.row}>
            <Text style={styles.cell}>{item.sno}</Text>
            <Text style={styles.cell}>{item.emi}</Text>
            <Text style={styles.cell}>{item.dueDate}</Text>
            <Text style={styles.cell}>{item.status}</Text>
            <Text style={styles.cell}>{item.penalty}</Text>
        </View>
    );

    return (
        <ScrollView style={styles.container}>
            {/* 👇 Horizontal Scrollable Table */}
            <ScrollView horizontal showsHorizontalScrollIndicator={true}>
                <View>
                    {/* Header Row */}
                    <View style={[styles.row, styles.headerRow]}>
                        <Text style={[styles.cell, styles.headerText]}>S.No</Text>
                        <Text style={[styles.cell, styles.headerText]}>EMI Amt</Text>
                        <Text style={[styles.cell, styles.headerText]}>Due Date</Text>
                        <Text style={[styles.cell, styles.headerText]}>Status</Text>
                        <Text style={[styles.cell, styles.headerText]}>Penalty</Text>
                    </View>

                    {/* EMI List */}
                    <FlatList
                        data={data}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id}
                    />
                </View>
            </ScrollView>

            {/* Divider */}
            <View style={styles.divider} />



            <View style={{ paddingHorizontal: 15 }}>
                {/* Price Details */}
                <Text style={styles.priceTitle}>Price Details</Text>

                <View style={styles.priceCard}>
                    <View style={styles.priceRow}>
                        <Icon name="account-balance" size={18} color="#000" />
                        <Text style={styles.priceText}> Principle Amount </Text>
                        <Text style={styles.priceValue}>₹50,000</Text>
                    </View>

                    <View style={styles.priceRow}>
                        <Icon name="bar-chart" size={18} color="#000" />
                        <Text style={styles.priceText}> Total Interest </Text>
                        <Text style={styles.priceValue}>₹5,000</Text>
                    </View>

                    <View style={styles.priceRow}>
                        <Icon name="payment" size={18} color="#000" />
                        <Text style={styles.priceText}> Processing Fee </Text>
                        <Text style={styles.priceValue}>₹1,000</Text>
                    </View>
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8F9FA",
    },
    row: {
        flexDirection: "row",
        borderBottomWidth: 0.8,
        borderColor: "#ccc",
        paddingVertical: 10,
        paddingHorizontal: 5,
        minWidth: 500, // 👈 important for horizontal scroll
        fontFamily: "DM Sans Regular",

    },
    headerRow: {
        backgroundColor: ColorPath.purple,
        color: 'white',
        borderTopWidth: 1,
        borderBottomWidth: 1,
        fontFamily: "DM Sans Regular",

    },
    cell: {
        flex: 1,
        fontSize: 14,
        textAlign: "center",
        color: "#333",
        minWidth: 100, // 👈 each column fixed width
        fontFamily: "DM Sans Regular",

    },
    headerText: {
        fontWeight: "bold",
        fontSize: 15,
        // color: "#000",
        color: 'white',
        fontFamily: "DM Sans Regular",

    },
    divider: {
        marginVertical: 20,
        fontFamily: "DM Sans Regular",

    },
    priceTitle: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 8,
        color: "#000",
        fontFamily: "DM Sans Regular",

    },
    priceCard: {
        backgroundColor: "#f6f4f3",
        padding: 12,
        borderRadius: 8,
        elevation: 2,
        fontFamily: "DM Sans Regular",

    },
    priceRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10,
        alignItems: "center",
        fontFamily: "DM Sans Regular",

    },
    priceText: {
        fontSize: 14,
        color: "#444",
        flex: 1,
        marginLeft: 5,
        fontFamily: "DM Sans Regular",

    },
    priceValue: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#000",
        fontFamily: "DM Sans Regular",

    },
});

export default PriceDetailsScreen;
