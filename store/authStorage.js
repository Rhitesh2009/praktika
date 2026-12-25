import * as SecureStore from 'expo-secure-store';

const AUTH_KEY = 'kost-auth-data';

export const authStorage = {
  async save(data) {
    if (typeof SecureStore.setItemAsync !== 'function') {
      throw new Error('SecureStore.setItemAsync недоступна');
    }

    await SecureStore.setItemAsync(
      AUTH_KEY,
      JSON.stringify(data)
    );
  },

  async load() {
    if (typeof SecureStore.getItemAsync !== 'function') {
      throw new Error('SecureStore.getItemAsync недоступна');
    }

    const data = await SecureStore.getItemAsync(AUTH_KEY);

    return data ? JSON.parse(data) : null;
  },

  async remove() {
    await SecureStore.deleteItemAsync(AUTH_KEY);
  },
};
