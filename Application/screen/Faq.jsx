import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
} from 'react-native';
import Collapsible from 'react-native-collapsible';
import Icon from 'react-native-vector-icons/Feather';
import ColorPath from '../constant/ColorPath';

const sections = [
    'About PayAaramSe:',
    'Who is covered under this privacy policy:',
    'Consent:',
    'Types of information collected:',
    'Source of Information:',
    'Purpose and Permissions:',
    'Use of the Data collected by PayAaramSe:',
    'Data Storage, Retention and Handling:',
];

const Faq = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleSection = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <View style={styles.container}>


            <ScrollView style={styles.content}>
                <Text style={styles.title}>PayAaramSe Privacy Policy</Text>
                {sections.map((title, index) => (
                    <View key={index} style={styles.accordionItem}>
                        <TouchableOpacity
                            onPress={() => toggleSection(index)}
                            style={styles.accordionHeader}
                        >
                            <Text style={styles.accordionTitle}>{title}</Text>
                            <Icon
                                name={activeIndex === index ? 'chevron-up' : 'chevron-down'}
                                size={24}
                                color="#000"
                                style={styles.chevronIcon}
                            />

                        </TouchableOpacity>
                        <Collapsible collapsed={activeIndex !== index}>
                            <Text style={styles.accordionContent}>
                                PayAaramSe (“PayAaramSe”, “We”, “Our”, “Us”) is engaged in the business of providing technology products and platforms to various businesses and merchants through its Websites, Apps and Platforms (defined below), in addition to certain data processing services to its customers and other businesses. PayAaramSe provides its products and services to you by partnering with lending partners (“Partner Lenders”) who are registered with the Reserve Bank of India (“RBI”) to provide financial products and services. PayAaramSe belongs to SDAL Mart Pvt. Ltd. registered at the Registrar of Companies, Jaipur.
                            </Text>
                        </Collapsible>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f6f4f3", },

    content: { padding: 16 },
    title: {
        fontSize: 22,
        fontWeight: '700',
        marginBottom: 25,
        color: '#333',
        fontFamily: 'DM Sans Regular',
    },
    accordionItem: {
        borderWidth: 1,
        borderColor: '#eee',
        marginBottom: 10,
        borderRadius: 6,
        overflow: 'hidden',
        fontFamily: 'DM Sans Regular',
    },
    accordionHeader: {
        padding: 12,
        backgroundColor: '#f9f9f9',
        flexDirection: 'row',
        justifyContent: 'space-between',
        fontFamily: 'DM Sans Regular',
    },
    accordionTitle: {
        fontWeight: '600',
        fontSize: 16,
        color: '#000000ff',
        fontFamily: 'DM Sans Regular',
    },
    accordionContent: {
        padding: 12,
        fontSize: 14,
        color: '#444',
        backgroundColor: '#fff',
        fontFamily: 'DM Sans Regular',
        lineHeight: 24
    },
});

export default Faq;

