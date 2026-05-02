import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { AppStackParams } from '../../navigation/AppNavigation';
import { NativeBottomTabScreenProps } from '@react-navigation/bottom-tabs/unstable';
import { useNumberStore } from '../../stores/NumberStore';

type Props = NativeBottomTabScreenProps<AppStackParams, 'MyAccountTab'>;

export function MyAccountTab(props: Props) {
  const number = useNumberStore(s => s.number);
  const increment = useNumberStore(s => s.increment);
  const decrement = useNumberStore(s => s.decrement);

  return (
    <View>
      <Text>
        Aquí codifica la interfaz para tu pantalla de {props.route.name}
      </Text>

      <View>
        <Text>Controladores {number}</Text>

        <Button onPress={increment} title="Incrementar" />
        <Button onPress={decrement} title="Decrementar" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
