import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const promoCards = [
  {
    title: 'POWERFUL TECH.\nIMMERSIVE SOUND.',
    image:
      require('../../../assets/images/Headphones.png'),
  },
  {
    title: 'EXPERIENCE PURE\nPERFORMANCE',
    image:
      require('../../../assets/images/laptop.png'),
  },
];

export default function PromoCards() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.list}
    >
      {promoCards.map((card) => (
        <View
          key={card.title}
          style={styles.card}
        >
          <Image
            source={card.image}
            resizeMode="cover"
            style={styles.backgroundImage}
            accessible={false}
          />
          <View style={styles.overlay} />

          <View style={styles.content}>
            <Text style={styles.title}>{card.title}</Text>

            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>SHOP NOW</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 10,
  },
  card: {
    width: 230,
    height: 165,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.28)',
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  content: {
    padding: 10,
  },
  title: {
    color: '#D9FF52',
    fontSize: 15,
    lineHeight: 17,
    fontWeight: '900',
    marginBottom: 7,
  },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 3,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  buttonText: {
    color: '#101820',
    fontSize: 8,
    fontWeight: '700',
  },
});
