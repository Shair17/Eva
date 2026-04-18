import { Button } from '@react-navigation/elements';
import React, { useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Animated,
  useAnimatedValue,
} from 'react-native';

export function BounceAnimation() {
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);
  const translateY = useAnimatedValue(0);

  const onAnimationStart = () => {
    animationRef.current = Animated.loop(
      Animated.sequence([
        Animated.timing(translateY, {
          toValue: -10,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
    );

    animationRef.current?.start();
  };

  const onAnimationEnd = () => {
    animationRef.current?.stop();

    translateY.setValue(0);
  };

  return (
    <View style={styles.animacionContenedor}>
      <Text>Bounce</Text>

      <Animated.View
        style={[
          styles.circulo,
          {
            transform: [
              {
                translateY,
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
  circulo: {
    width: 50,
    height: 50,
    borderRadius: 100,
    backgroundColor: 'blue',
  },
});
