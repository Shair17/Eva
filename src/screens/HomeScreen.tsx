import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { HorizontalAnimation } from '../components/HorizontalAnimation';
import { VerticalAnimation } from '../components/VerticalAnimation';
import { GrowAnimation } from '../components/GrowAnimation';
import { RotationAnimation } from '../components/RotationAnimation';
import { SpinnerAnimation } from '../components/SpinnerAnimation';
import { BounceAnimation } from '../components/BounceAnimation';
import { ShakeAnimation } from '../components/ShakeAnimation';

export function HomeScreen() {
  return (
    <ScrollView style={{ backgroundColor: 'whited' }}>
      <View style={styles.body}>
        <Text style={styles.title}>Animaciones</Text>

        <HorizontalAnimation />

        <VerticalAnimation />

        <GrowAnimation />

        <RotationAnimation />

        <SpinnerAnimation />

        <BounceAnimation />

        <ShakeAnimation />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: 'white',
    padding: 14,
    gap: 14,
  },
  title: {
    fontWeight: 'semibold',
    fontSize: 24,
  },
});
