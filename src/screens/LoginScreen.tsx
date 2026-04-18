import { Button } from '@react-navigation/elements';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Text, View, useAnimatedValue } from 'react-native';
import { AuthStackParamList } from '../navigation/AuthNavigation';

type Props = NativeStackScreenProps<AuthStackParamList, 'LoginScreen'>;

export function LoginScreen(props: Props) {
  const fadeAnim = useAnimatedValue(0);

  const onLogin = () => {
    props.navigation.replace('App' as any, {
      screen: 'HomeTab',
    });
  };

  return (
    <View>
      <Text>Iniciar sesión</Text>

      <Button onPressIn={onLogin}>Ingresar</Button>
    </View>
  );
}
