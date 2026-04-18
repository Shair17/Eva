import { useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { openSettings } from 'react-native-permissions';
import { usePermission } from '../contexts/PermissionContext';

export const LocationPermissionsScreen: React.FC = () => {
  const { requestPermision, locationPermissionStatus } = usePermission();

  const handleRequestLocationPermission = useCallback(async () => {
    try {
      if (locationPermissionStatus === 'blocked') {
        await openSettings();
      } else {
        await requestPermision();
      }
    } catch (error) {
      console.log('handleAskLocationPermission error', error);
    }
  }, [requestPermision, locationPermissionStatus]);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconWrapper}>
          <Ionicons name="location" color="#fff" size={32} />
        </View>

        <Text style={styles.title}>Localización</Text>

        <Text style={styles.description}>
          Al permitir la localización, podremos darte un mejor servicio.
        </Text>
      </View>

      <View style={styles.footer}>
        {locationPermissionStatus === 'blocked' ? (
          <View style={styles.blockedBanner}>
            <Text style={styles.blockedText}>
              Al parecer tienes bloqueada la localización en los permisos de la
              aplicación, por favor presiona el botón de abajo para ir a
              configuración.
            </Text>
          </View>
        ) : null}

        <TouchableOpacity
          style={styles.button}
          onPress={handleRequestLocationPermission}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            {locationPermissionStatus === 'blocked'
              ? 'Ir a la Configuración'
              : 'Habilitar'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 24,
  },
  content: {
    flex: 1,
    gap: 16,
  },
  iconWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 36,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  description: {
    fontSize: 18,
    color: '#1C1C1E',
    lineHeight: 26,
  },
  descriptionBold: {
    fontSize: 18,
    fontWeight: '600',
    color: '#3B82F6',
  },
  footer: {
    gap: 20,
  },
  blockedBanner: {
    backgroundColor: '#FEE2E2',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EF4444',
    padding: 16,
  },
  blockedText: {
    color: '#EF4444',
    fontWeight: '500',
    fontSize: 14,
    lineHeight: 20,
  },
  button: {
    width: '100%',
    backgroundColor: '#3B82F6',
    borderRadius: 999,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
