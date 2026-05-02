import React from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { MenuTab } from '../screens/Tabs/MenuTab';
import { MyAccountTab } from '../screens/Tabs/MyAccountTab';
import { PublicationsTab } from '../screens/Tabs/PublicationsTab';
import { ProgrammingTab } from '../screens/Tabs/ProgrammingTab';
import { HomeTab } from '../screens/Tabs/HomeTab';

export type AppStackParams = {
  HomeTab: undefined;
  ProgrammingTab: undefined;
  PublicationsTab: undefined;
  MyAccountTab: undefined;
  MenuTab: undefined;
};

const AppTab = createBottomTabNavigator<AppStackParams>();

export function AppNavigation() {
  return (
    <AppTab.Navigator>
      <AppTab.Screen
        name="HomeTab"
        component={HomeTab}
        options={{
          title: 'Inicio',
          tabBarIcon(props) {
            return (
              <Ionicons
                name={props.focused ? 'home' : 'home-outline'}
                size={props.size}
                color={props.color}
              />
            );
          },
        }}
      />

      <AppTab.Screen
        name="ProgrammingTab"
        component={ProgrammingTab}
        options={{
          title: 'Programación',
          tabBarIcon(props) {
            return (
              <Ionicons
                name={props.focused ? 'calendar' : 'calendar-outline'}
                size={props.size}
                color={props.color}
              />
            );
          },
        }}
      />

      <AppTab.Screen
        name="PublicationsTab"
        component={PublicationsTab}
        options={{
          title: 'Publicaciones',
          tabBarIcon(props) {
            return (
              <Ionicons
                name={props.focused ? 'chatbubbles' : 'chatbubbles-outline'}
                size={props.size}
                color={props.color}
              />
            );
          },
        }}
      />

      <AppTab.Screen
        name="MyAccountTab"
        component={MyAccountTab}
        options={{
          title: 'Mi cuenta',
          tabBarIcon(props) {
            return (
              <Ionicons
                name={props.focused ? 'person-circle' : 'person-circle-outline'}
                size={props.size}
                color={props.color}
              />
            );
          },
        }}
      />

      <AppTab.Screen
        name="MenuTab"
        component={MenuTab}
        options={{
          title: 'Menú',
          tabBarIcon(props) {
            return (
              <Ionicons
                name={props.focused ? 'menu' : 'menu-outline'}
                size={props.size}
                color={props.color}
              />
            );
          },
        }}
      />
    </AppTab.Navigator>
  );
}
