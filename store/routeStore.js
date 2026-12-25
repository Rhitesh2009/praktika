import { create } from 'zustand';

import {
  persist,
  createJSONStorage,
} from 'zustand/middleware';

import AsyncStorage from '@react-native-async-storage/async-storage';

export const useRouteStore = create(
  persist(
    (set) => ({
      // Данные последнего маршрута
      routeData: null,

      // Начальная точка GPS
      startLocation: null,

      // Конечная точка — парковка
      destination: null,

      // Сохранение маршрута
      setRoute: (routeData, startLocation, destination) => {
        set({
          routeData,
          startLocation,
          destination,
        });
      },

      // Удаление сохранённого маршрута
      clearRoute: () => {
        set({
          routeData: null,
          startLocation: null,
          destination: null,
        });
      },
    }),
    {
      name: 'parkback-route-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);