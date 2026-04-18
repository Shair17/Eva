import { Button } from '@react-navigation/elements';
import React, { useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Animated,
  useAnimatedValue,
} from 'react-native';

export function GrowAnimation() {
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);
  const scale = useAnimatedValue(1);

  const onAnimationStart = () => {
    animationRef.current = Animated.loop(
      Animated.sequence([
        Animated.spring(scale, {
          toValue: 1.5,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          useNativeDriver: true,
        }),
      ]),
    );

    animationRef.current?.start();
  };

  const onAnimationEnd = () => {
    animationRef.current?.stop();

    scale.setValue(0);
  };

  return (
    <View style={styles.animacionContenedor}>
      <Text>
        Cuadrado que se hace más grande y luego vuelve a la normalidad
      </Text>

      <View
        style={{
          height: 75,
          alignContent: 'center',
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}
      >
        <Animated.View
          style={[
            styles.circulo,
            {
              transform: [
                {
                  scale,
                },
              ],
            },
          ]}
        />
      </View>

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
    backgroundColor: 'red',
  },
});
