
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function HomeHeader() {
  return (
    <View style={styles.container}>

      {/* Logo */}
      <Text style={styles.logo}>SGT 365</Text>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search-outline"
          size={17}
          color="#AAB4C0"
        />

        <TextInput
          placeholder="Search products..."
          placeholderTextColor="#AAB4C0"
          style={styles.searchInput}
        />
      </View>

      {/* Header Icons */}
      <View style={styles.iconsContainer}>

        <TouchableOpacity>
          <Ionicons
            name="person-outline"
            size={22}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        <TouchableOpacity>
          <Ionicons
            name="bag-outline"
            size={22}
            color="#FFFFFF"
          />
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#030B14',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 15,
    borderBottomWidth: 2,
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#26313D',
    borderRadius: 6,
    paddingHorizontal: 8,
    width: 125,
    height: 35,
  },

  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 10,
    marginLeft: 5,
    paddingVertical: 0,
  },

  iconsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
});
