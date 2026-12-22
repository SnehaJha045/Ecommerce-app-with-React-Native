import React from 'react';
import {  ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AnnouncementBar from '../../components/home/AnnouncementBar';
import HomeHeader from '../../components/home/HomeHeader';
import HeroSection from '../../components/home/HeroSection';
import BenefitsBar from '../../components/home/BenefitsBar';
import PromoCards from '../../components/home/PromoCards';
import CategoriesSection from '../../components/home/CategoriesSection';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <AnnouncementBar />
        <HomeHeader />
        <HeroSection />
        <BenefitsBar />
        <PromoCards />
        <CategoriesSection />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
