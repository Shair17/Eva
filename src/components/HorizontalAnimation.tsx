import { Button } from '@react-navigation/elements';
import React, { useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Animated,
  useAnimatedValue,
} from 'react-native';

export function HorizontalAnimation() {
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);
  const translateX = useAnimatedValue(0);

  const onAnimationStart = () => {
    animationRef.current = Animated.loop(
      Animated.sequence([
        Animated.timing(translateX, {
          toValue: 200,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(translateX, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    );

    animationRef.current?.start();
  };

  const onAnimationEnd = () => {
    animationRef.current?.stop();

    translateX.setValue(0);
  };

  return (
    <View style={styles.animacionContenedor}>
      <Text>Círculo delizándose horizontalmente</Text>

      <Animated.View
        style={[
          styles.circulo,
          {
            transform: [
              {
                translateX,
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
