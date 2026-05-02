import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV();

export const storageInterface = {
  getItem: (key: string) => {
    return storage.getString(key);
  },
  setItem: (key: string, value: string) => {
    storage.set(key, value);
  },
  removeItem: (key: string) => {
    storage.remove(key);
  },
};
