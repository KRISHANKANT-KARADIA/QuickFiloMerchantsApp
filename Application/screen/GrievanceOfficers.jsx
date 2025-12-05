import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, SafeAreaView, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ColorPath from '../constant/ColorPath';
const GrievanceOfficer = () => {
    const navigation = useNavigation();

    const handleViewPolicy = () => {
        // Replace this with your actual URL
        Linking.openURL('https://example.com/grievance-policy');
    };

    return (
        <View style={styles.container}>

            <ScrollView>

                {/* Details */}
                <View style={styles.content}>
                    <View style={styles.card}>
                        <View style={styles.row}>
                            <Text style={styles.label}>Officer :</Text>
                            <Text style={styles.value}>Ayush Sharma</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Number :</Text>
                            <Text style={styles.value}>+91 925701203</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Email :</Text>
                            <Text style={styles.value}>ayush@sdal.in</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Customer Grievance Policy :</Text>
                            <TouchableOpacity onPress={handleViewPolicy}>
                                <Text style={styles.link}>view</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.card}>
                        <View style={styles.row}>
                            <Text style={styles.label}>Officer :</Text>
                            <Text style={styles.value}>Ayush Sharma</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Number :</Text>
                            <Text style={styles.value}>+91 925701203</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Email :</Text>
                            <Text style={styles.value}>ayush@sdal.in</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Customer Grievance Policy :</Text>
                            <TouchableOpacity onPress={handleViewPolicy}>
                                <Text style={styles.link}>view</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.card}>
                        <View style={styles.row}>
                            <Text style={styles.label}>Officer :</Text>
                            <Text style={styles.value}>Ayush Sharma</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Number :</Text>
                            <Text style={styles.value}>+91 925701203</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Email :</Text>
                            <Text style={styles.value}>ayush@sdal.in</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Customer Grievance Policy :</Text>
                            <TouchableOpacity onPress={handleViewPolicy}>
                                <Text style={styles.link}>view</Text>
                            </TouchableOpacity>
                        </View>
                    </View>


                    <View style={styles.card}>
                        <View style={styles.row}>
                            <Text style={styles.label}>Officer :</Text>
                            <Text style={styles.value}>Ayush Sharma</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Number :</Text>
                            <Text style={styles.value}>+91 925701203</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Email :</Text>
                            <Text style={styles.value}>ayush@sdal.in</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Customer Grievance Policy :</Text>
                            <TouchableOpacity onPress={handleViewPolicy}>
                                <Text style={styles.link}>view</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.card}>
                        <View style={styles.row}>
                            <Text style={styles.label}>Officer :</Text>
                            <Text style={styles.value}>Ayush Sharma</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Number :</Text>
                            <Text style={styles.value}>+91 925701203</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Email :</Text>
                            <Text style={styles.value}>ayush@sdal.in</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Customer Grievance Policy :</Text>
                            <TouchableOpacity onPress={handleViewPolicy}>
                                <Text style={styles.link}>view</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.card}>
                        <View style={styles.row}>
                            <Text style={styles.label}>Officer :</Text>
                            <Text style={styles.value}>Ayush Sharma</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Number :</Text>
                            <Text style={styles.value}>+91 925701203</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Email :</Text>
                            <Text style={styles.value}>ayush@sdal.in</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Customer Grievance Policy :</Text>
                            <TouchableOpacity onPress={handleViewPolicy}>
                                <Text style={styles.link}>view</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

export default GrievanceOfficer;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f6f4f3",
    },

    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        margin: 5,
    },
    content: {
        paddingHorizontal: 10,
        paddingTop: 10,
        fontFamily: 'DM Sans Regular',
    },
    row: {
        flexDirection: 'row',
        justifyContent: "space-between",
        marginBottom: 16,
        flexWrap: 'wrap',
        fontFamily: 'DM Sans Regular',
    },
    label: {
        color: '#888',
        fontSize: 16,
        fontWeight: '600',
        marginRight: 5,
        fontFamily: 'DM Sans Regular',
    },
    value: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
        fontFamily: 'DM Sans Regular',
    },
    link: {
        fontSize: 16,
        fontWeight: '600',
        color: '#003f7f',
        fontFamily: 'DM Sans Regular',
    },
});
