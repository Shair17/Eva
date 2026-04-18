import { useEffect } from 'react';
import { usePermission } from '../contexts/PermissionContext';
import { AppState } from 'react-native';

export function usePermissionListener() {
  const { checkPermision } = usePermission();

  useEffect(() => {
    checkPermision();

    const subscription = AppState.addEventListener('change', state => {
      if (state === 'active') {
        checkPermision();
      }
    });

    return () => subscription.remove();
  }, [checkPermision]);
}
