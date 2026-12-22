import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AnnouncementBar() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Ionicons name="bag-outline" size={14} color="#D9E9A0" />
        <Text style={styles.text}>Free Shipping on Orders Over $50</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#26352D',
    paddingVertical: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  text: {
    color: '#D9E9A0',
    fontSize: 11,
    fontWeight: '500',
  },
});