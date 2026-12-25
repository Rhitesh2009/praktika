import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { mockParkings } from '../data/mockParkings';

export const useParkingStore = create(
  persist(
    (set, get) => ({
      // Состояние
      parkings: [],
      savedParkingId: null,
      isLoading: false,
      isInitialized: false,
      error: null,

      // Загрузка парковок с имитацией задержки
      loadParkings: async () => {
        set({ isLoading: true, error: null });

        try {
          await new Promise((resolve) => setTimeout(resolve, 1000));

          // При первом запуске загружаем мок-данные.
          // После этого используем локально сохранённые данные.
          if (!get().isInitialized) {
            set({
              parkings: mockParkings,
              isInitialized: true,
            });
          }

          return get().parkings;
        } catch (error) {
          set({ error: 'Не удалось загрузить парковки' });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      // Добавление парковки
      addParking: async (parkingData) => {
        await new Promise((resolve) => setTimeout(resolve, 300));

        const newParking = {
          id: `parking-${Date.now()}`,
          title: 'Новая парковка',
          description: '',
          client: {
            name: '',
            phone: '',
            email: '',
          },
          address: {
            country: '',
            city: '',
            street: '',
            building: '',
            fullAddress: '',
          },
          coordinates: {
            latitude: 0,
            longitude: 0,
          },
          status: 'pending',
          statusHistory: [
            {
              status: 'pending',
              date: new Date().toISOString(),
              comment: 'Парковка создана',
            },
          ],
          priority: 'medium',
          photos: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          ...parkingData,
        };

        set((state) => ({
  parkings: [newParking, ...state.parkings],
  savedParkingId: newParking.id,
}));

        return newParking;
      },

      // Обновление парковки
      updateParking: async (id, updatedData) => {
        await new Promise((resolve) => setTimeout(resolve, 300));

        const currentParking = get().parkings.find(
          (parking) => parking.id === id
        );

        if (!currentParking) {
          throw new Error('Парковка не найдена');
        }

        const updatedParking = {
          ...currentParking,
          ...updatedData,

          client: {
            ...currentParking.client,
            ...(updatedData.client || {}),
          },

          address: {
            ...currentParking.address,
            ...(updatedData.address || {}),
          },

          coordinates: {
            ...currentParking.coordinates,
            ...(updatedData.coordinates || {}),
          },

          updatedAt: new Date().toISOString(),

          statusHistory:
            updatedData.status &&
            updatedData.status !== currentParking.status
              ? [
                  ...currentParking.statusHistory,
                  {
                    status: updatedData.status,
                    date: new Date().toISOString(),
                    comment: 'Статус изменён',
                  },
                ]
              : currentParking.statusHistory,
        };

        set((state) => ({
          parkings: state.parkings.map((parking) =>
            parking.id === id ? updatedParking : parking
          ),
        }));

        return updatedParking;
      },

      // Удаление парковки
      deleteParking: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 300));

        set((state) => ({
  parkings: state.parkings.filter(
    (parking) => parking.id !== id
  ),
  savedParkingId:
    state.savedParkingId === id
      ? null
      : state.savedParkingId,
}));
      },
    }),

    {
      name: 'parkback-parking-storage',
      storage: createJSONStorage(() => AsyncStorage),

      // Сохраняем только данные, а не временное состояние загрузки
      partialize: (state) => ({
  parkings: state.parkings,
  isInitialized: state.isInitialized,
  savedParkingId: state.savedParkingId,
}),
    }
  )
);