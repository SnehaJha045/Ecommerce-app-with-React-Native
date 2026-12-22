import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

export default function HeroSection() {
  const { width } = useWindowDimensions();

  return (
    <View style={styles.hero}>
      <Image
        source={require('../../../assets/images/HERO_IMAGE.png')}
        resizeMode="cover"
        style={styles.backgroundImage}
        accessible={false}
      />
      <View style={styles.overlay} />

      <View style={styles.content}>
        <Text style={[styles.heading, { fontSize: width * 0.047 }]}>
          POWER YOUR WORLD
          {'\n'}
          WITH INNOVATION
        </Text>

        <Text style={[styles.description, { fontSize: width * 0.019 }]}>
          Step into a collection of modern electronics where performance,
          precision, and aesthetics come together. From innovative personal
          devices to smart everyday accessories, discover products built to
          deliver dependable functionality and a seamless user experience.
        </Text>

        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>SHOP NOW</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    width: '100%',
    aspectRatio: 1.88,
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: '#052C31',
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 10, 14, 0.12)',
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
    width: '55%',
    paddingLeft: '6%',
    paddingRight: 8,
  },
  heading: {
    color: '#D9FF52',
    fontWeight: '900',
    lineHeight: 1.08 * 18,
    marginBottom: 8,
  },
  description: {
    color: '#E0E7E7',
    lineHeight: 1.4 * 7,
    marginBottom: 12,
  },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 4,
  },
  buttonText: {
    color: '#06151B',
    fontSize: 8,
    fontWeight: '700',
  },
});
