import React from 'react';
import {
  createNativeStackNavigator,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import { LoginScreen } from '../screens/LoginScreen';
import { RootStackParamList } from './RootNavigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Auth'>;

export type AuthStackParamList = {
  LoginScreen: undefined;
};

const AuthStack = createNativeStackNavigator<AuthStackParamList>();

export function AuthNavigation({}: Props) {
  return (
    <AuthStack.Navigator>
      <AuthStack.Screen name="LoginScreen" component={LoginScreen} />
    </AuthStack.Navigator>
  );
}
