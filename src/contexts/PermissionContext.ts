import React, { useContext } from 'react';
import { PermissionStatus as RNPermissionStatus } from 'react-native-permissions';

export type PermissionStatus = RNPermissionStatus | 'loading';

interface PermissionContextType {
  locationPermissionStatus: PermissionStatus;
  checkPermision: () => Promise<void>;
  requestPermision: () => Promise<void>;
}

export const PermissionContext =
  React.createContext<PermissionContextType | null>(null);

export function usePermission() {
  const context = useContext(PermissionContext);

  if (!context) {
    throw new Error(
      'usePermission debe ser agregado dentro del PermissionsProvider',
    );
  }

  return context;
}
