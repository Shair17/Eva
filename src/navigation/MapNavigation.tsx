import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LocationPermissionsScreen } from '../screens/LocationPermissionsScreen';
import { LoadingScreen } from '../screens/LoadingScreen';
import { MapScreen } from '../screens/MapScreen';
import { usePermission } from '../contexts/PermissionContext';

export type MapStackParamList = {
  LoadingScreen: undefined;
  LocationPermissionsScreen: undefined;
  MapScreen: undefined;
};

const MapStack = createNativeStackNavigator<MapStackParamList>();

export function MapNavigation() {
  const { locationPermissionStatus } = usePermission();

  return (
    <MapStack.Navigator>
      {locationPermissionStatus === 'loading' ? (
        <MapStack.Screen
          name="LoadingScreen"
          component={LoadingScreen}
          options={{
            headerShown: false,
          }}
        />
      ) : locationPermissionStatus !== 'granted' ? (
        <MapStack.Screen
          name="LocationPermissionsScreen"
          component={LocationPermissionsScreen}
          options={{
            title: 'Permisos de Ubicación',
          }}
        />
      ) : (
        <MapStack.Screen name="MapScreen" component={MapScreen} />
      )}
    </MapStack.Navigator>
  );
}
