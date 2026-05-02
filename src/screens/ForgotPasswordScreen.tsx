import React from 'react';
import { Text, View } from 'react-native';
import { AuthStackParams } from '../navigation/AuthNavigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<AuthStackParams, 'ForgotPasswordScreen'>;

export function ForgotPasswordScreen(props: Props) {
  return (
    <View>
      <Text>
        Aquí codifica la interfaz para tu pantalla de {props.route.name}
      </Text>
    </View>
  );
}
