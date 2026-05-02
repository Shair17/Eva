import { AppState, Platform } from 'react-native';

import { createClient, processLock } from '@supabase/supabase-js';
import { storageInterface } from './storage';

const supabaseUrl = 'https://yoxmosokekvqbdfupdgl.supabase.co';
const supabaseAnonKey = 'sb_publishable_MIbSrIb-Ey5gqMXh4kUQZg_CncJF_TM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    ...(Platform.OS !== 'web' ? { storage: storageInterface } : {}),
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
    lock: processLock,
  },
});

// Tells Supabase Auth to continuously refresh the session automatically
// if the app is in the foreground. When this is added, you will continue
// to receive `onAuthStateChange` events with the `TOKEN_REFRESHED` or
// `SIGNED_OUT` event if the user's session is terminated. This should
// only be registered once.
if (Platform.OS !== 'web') {
  AppState.addEventListener('change', state => {
    if (state === 'active') {
      supabase.auth.startAutoRefresh();
    } else {
      supabase.auth.stopAutoRefresh();
    }
  });
}
