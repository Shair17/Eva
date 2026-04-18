import { Button } from '@react-navigation/elements';
import React, { useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Animated,
  useAnimatedValue,
  Easing,
} from 'react-native';

export function SpinnerAnimation() {
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);
  const rotate = useAnimatedValue(0);

  const onAnimationStart = () => {
    animationRef.current = Animated.loop(
      Animated.sequence([
        Animated.timing(rotate, {
          toValue: 1,
          duration: 800,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ]),
    );

    animationRef.current?.start();
  };

  const onAnimationEnd = () => {
    animationRef.current?.stop();

    rotate.setValue(0);
  };

  const rotation = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.animacionContenedor}>
      <Text>Spinner</Text>

      <Animated.View
        style={[
          styles.cuadrado,
          {
            transform: [
              {
                rotate: rotation,
              },
            ],
          },
        ]}
      />

      <View style={styles.botonesContenedor}>
        <Button style={styles.boton} onPressIn={onAnimationStart}>
          Iniciar
        </Button>
        <Button style={styles.boton} onPressIn={onAnimationEnd}>
          Detener
        </Button>
      </View>
    </View>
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
  animacionContenedor: {
    gap: 8,
  },
  botonesContenedor: {
    flexDirection: 'row',
    gap: 4,
  },
  boton: {
    flex: 1,
  },
  cuadrado: {
    width: 50,
    height: 50,
    borderRadius: 100,
    borderWidth: 3,
    borderColor: 'transparent',
    borderTopColor: '#007AFF',
  },
});
