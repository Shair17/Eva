import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppNavigation, AppStackParams } from './AppNavigation';
import { AuthNavigation, AuthStackParams } from './AuthNavigation';
import { NavigatorScreenParams } from '@react-navigation/native';
import { supabase } from '../lib/supabase';
import { JwtPayload } from '@supabase/supabase-js';
import { LoadingScreen } from '../screens/LoadingScreen';
import { useAuth } from '../providers/AuthProvider';

export type RootStackParams = {
  AuthNavigation: NavigatorScreenParams<AuthStackParams>;
  AppNavigation: NavigatorScreenParams<AppStackParams>;
  LoadingScreen: undefined;
};

const RootStack = createNativeStackNavigator<RootStackParams>();

export function RootNavigation() {
  const auth = useAuth();
  const isAuthenticated = !!auth.user;

  return (
    <RootStack.Navigator>
      {!auth.initialized ? (
        <RootStack.Screen
          name="LoadingScreen"
          component={LoadingScreen}
          options={{ headerShown: false }}
        />
      ) : isAuthenticated ? (
        <RootStack.Screen
          name="AppNavigation"
          component={AppNavigation}
          options={{ headerShown: false }}
        />
      ) : (
        <RootStack.Screen
          name="AuthNavigation"
          component={AuthNavigation}
          options={{ headerShown: false }}
        />
      )}
    </RootStack.Navigator>
  );
}
