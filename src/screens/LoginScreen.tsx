import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParams } from '../navigation/AuthNavigation';
import { Button, Text, View } from 'react-native';

type Props = NativeStackScreenProps<AuthStackParams, 'LoginScreen'>;

export function LoginScreen(props: Props) {
  return (
    <View>
      <Text>
        Aquí codifica la interfaz para tu pantalla de {props.route.name}
      </Text>

      <Button
        title="Iniciar sesión"
        onPress={() => props.navigation.replace('AppNavigation' as any)}
      />
    </View>
  );
}
