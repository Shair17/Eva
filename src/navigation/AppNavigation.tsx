import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NewAppScreen } from '@react-native/new-app-screen';
import { RootStackParamList } from './RootNavigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Ionicons from '@react-native-vector-icons/ionicons';
import { HomeScreen } from '../screens/HomeScreen';
import { PostsScreen } from '../screens/PostsScreen';
import { MapNavigation, MapStackParamList } from './MapNavigation';
import { NavigatorScreenParams } from '@react-navigation/native';

type Props = NativeStackScreenProps<RootStackParamList, 'App'>;

export type AppStackParamList = {
  HomeTab: undefined;
  ProgramacionTab: undefined;
  PublicacionesTab: undefined;
  MiCuentaTab: undefined;
  MapTab: NavigatorScreenParams<MapStackParamList>;
};

const AppTabStack = createBottomTabNavigator<AppStackParamList>();

export function AppNavigation({}: Props) {
  return (
    <AppTabStack.Navigator>
      <AppTabStack.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          title: 'Inicio',
          tabBarIcon({ color, size, focused }) {
            return (
              <Ionicons
                name={focused ? 'home' : 'home-outline'}
                size={size}
                color={color}
              />
            );
          },
        }}
      />
      <AppTabStack.Screen
        name="ProgramacionTab"
        component={NewAppScreen}
        options={{
          title: 'Programación',
          tabBarIcon({ color, size, focused }) {
            return (
              <Ionicons
                name={focused ? 'calendar' : 'calendar-outline'}
                size={size}
                color={color}
              />
            );
          },
        }}
      />
      <AppTabStack.Screen
        name="PublicacionesTab"
        component={PostsScreen}
        options={{
          title: 'Publicaciones',
          tabBarIcon({ color, size, focused }) {
            return (
              <Ionicons
                name={focused ? 'chatbubbles' : 'chatbubbles-outline'}
                size={size}
                color={color}
              />
            );
          },
        }}
      />
      <AppTabStack.Screen
        name="MiCuentaTab"
        component={NewAppScreen}
        options={{
          title: 'Mi cuenta',
          tabBarIcon({ color, size, focused }) {
            return (
              <Ionicons
                name={focused ? 'person-circle' : 'person-circle-outline'}
                size={size}
                color={color}
              />
            );
          },
        }}
      />
      <AppTabStack.Screen
        name="MapTab"
        component={MapNavigation}
        options={{
          headerShown: false,
          title: 'Mapa',
          tabBarIcon({ color, size, focused }) {
            return (
              <Ionicons
                name={focused ? 'map' : 'map-outline'}
                size={size}
                color={color}
              />
            );
          },
        }}
      />
    </AppTabStack.Navigator>
  );
}
