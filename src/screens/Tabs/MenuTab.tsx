import React from 'react';
import { Text, View } from 'react-native';
import { AppStackParams } from '../../navigation/AppNavigation';
import { NativeBottomTabScreenProps } from '@react-navigation/bottom-tabs/unstable';

type Props = NativeBottomTabScreenProps<AppStackParams, 'MenuTab'>;

export function MenuTab(props: Props) {
  return (
    <View>
      <Text>
        Aquí codifica la interfaz para tu pantalla de {props.route.name}
      </Text>
    </View>
  );
}
