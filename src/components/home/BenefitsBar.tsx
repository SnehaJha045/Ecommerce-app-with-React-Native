
import React from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const benefits = [
  {
    icon: 'car-outline',
    title: 'Free Shipping',
  },
  {
    icon: 'shield-checkmark-outline',
    title: '1 Year Warranty',
  },
  {
    icon: 'refresh-outline',
    title: 'Easy Returns',
  },
  {
    icon: 'lock-closed-outline',
    title: 'Secure Checkout',
  },
  {
    icon: 'headset-outline',
    title: '24/7 Support',
  },
] as const;

export default function BenefitsBar() {
  return (
    <View style={styles.container}>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {benefits.map((item, index) => (
          <View key={index} style={styles.benefitItem}>

            <Ionicons
              name={item.icon}
              size={21}
              color="#FFFFFF"
            />

            <Text style={styles.title}>
              {item.title}
            </Text>

          </View>
        ))}

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#030B14',
    borderTopWidth: 2,
    paddingVertical: 17,
  },

  scrollContent: {
    paddingHorizontal: 15,
    alignItems: 'center',
    gap: 28,
  },

  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
});
