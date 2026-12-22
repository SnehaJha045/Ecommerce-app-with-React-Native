import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Cart() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Cart Page</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5F9FF',
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#243F78',
    },
});