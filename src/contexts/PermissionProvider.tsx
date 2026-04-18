import React, { useCallback, useState } from 'react';
import { Platform } from 'react-native';
import {
  request,
  PERMISSIONS,
  check,
  Permission,
} from 'react-native-permissions';
import { PermissionStatus, PermissionContext } from './PermissionContext';

export const PermissionProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const [locationPermissionStatus, setLocationPermissionStatus] =
    useState<PermissionStatus>('loading');

  const getPermission = (): Permission =>
    Platform.OS === 'android'
      ? PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION
      : PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;

  const checkPermision = useCallback(async () => {
    const result = await check(getPermission());

    setLocationPermissionStatus(result);
  }, []);

  const requestPermision = useCallback(async () => {
    const result = await request(getPermission());

    setLocationPermissionStatus(result);
  }, []);

  return (
    <PermissionContext.Provider
      value={{
        locationPermissionStatus,
        checkPermision,
        requestPermision,
      }}
    >
      {children}
    </PermissionContext.Provider>
  );
};
