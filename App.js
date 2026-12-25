import React, { useEffect } from 'react';
import {
  NavigationContainer,
  DefaultTheme,
} from '@react-navigation/native';

import AppNavigator from './navigation/appnavigator';
import { ParkingProvider } from './store/ParkingContext';
import { useParkingStore } from './store/parkingStore';
import { COLORS } from './constans/theme';

const NavigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: COLORS.background,
    card: COLORS.white,
    text: COLORS.text,
    primary: COLORS.primary,
    border: COLORS.border,
  },
};

export default function App() {
  useEffect(() => {
    const loadParkings = () => {
      useParkingStore
        .getState()
        .loadParkings()
        .catch((error) => {
          console.warn('Ошибка загрузки парковок:', error);
        });
    };

    // Ждём восстановления данных из AsyncStorage
    const unsubscribe =
      useParkingStore.persist.onFinishHydration(loadParkings);

    // Если восстановление уже завершилось
    if (useParkingStore.persist.hasHydrated()) {
      loadParkings();
    }

    return unsubscribe;
  }, []);

  return (
    <ParkingProvider>
      <NavigationContainer theme={NavigationTheme}>
        <AppNavigator />
      </NavigationContainer>
    </ParkingProvider>
  );
}