import React from 'react';
import { View } from 'react-native';
import MapView from 'react-native-maps';

export function MapScreen() {
  return (
    <View style={{ flex: 1 }}>
      <MapView showsUserLocation style={{ flex: 1 }} />
    </View>
  );
}
