import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthNavigation } from './AuthNavigation';
import { AppNavigation } from './AppNavigation';
import { usePermissionListener } from '../hooks/usePermissionListener';

export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
};

const RootStack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigation() {
  usePermissionListener();

  return (
    <RootStack.Navigator initialRouteName="Auth">
      <RootStack.Screen
        name="Auth"
        component={AuthNavigation}
        options={{ headerShown: false }}
      />

      <RootStack.Screen
        name="App"
        component={AppNavigation}
        options={{ headerShown: false }}
      />
    </RootStack.Navigator>
  );
}
