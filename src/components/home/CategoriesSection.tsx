import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
const categories = [
  {
    name: 'MOBILE',
    image: require('../../../assets/images/smartphone_category.png'),
  },
  {
    name: 'SMART WATCH',
    image: require('../../../assets/images/Smartwatch_category.png'),
  },
  {
    name: 'HEADPHONES',
    image: require('../../../assets/images/headphone_category.png'),
  },
];

export default function CategoriesSection() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CATEGORIES</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {categories.map((category) => (
          <TouchableOpacity key={category.name} style={styles.card}>
            <Image
              source={category.image}
              style={styles.image}
              resizeMode="cover"
            />
            <View style={styles.shade} />
            <Text style={styles.categoryName}>{category.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    paddingTop: 18,
    paddingBottom: 12,
  },
  title: {
    marginBottom: 12,
    textAlign: 'center',
    color: '#171717',
    fontSize: 15,
    fontWeight: '900',
  },
  list: {
    paddingHorizontal: 10,
    gap: 9,
  },
  card: {
    width: 125,
    height: 165,
    overflow: 'hidden',
    backgroundColor: '#222222',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  shade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.12)',
  },
  categoryName: {
    position: 'absolute',
    left: 7,
    bottom: 7,
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
});