import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppNavigation, AppStackParams } from './AppNavigation';
import { AuthNavigation, AuthStackParams } from './AuthNavigation';
import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParams = {
  AuthNavigation: NavigatorScreenParams<AuthStackParams>;
  AppNavigation: NavigatorScreenParams<AppStackParams>;
};

const RootStack = createNativeStackNavigator<RootStackParams>();

export function RootNavigation() {
  return (
    <RootStack.Navigator>
      <RootStack.Screen
        name="AuthNavigation"
        component={AuthNavigation}
        options={{ headerShown: false }}
      />
      <RootStack.Screen
        name="AppNavigation"
        component={AppNavigation}
        options={{ headerShown: false }}
      />
    </RootStack.Navigator>
  );
}
