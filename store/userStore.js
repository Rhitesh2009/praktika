import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { authStorage } from './authStorage';

export const useUserStore = create(
  persist(
    (set, get) => ({
      user: {
        id: 'user-001',
        name: 'Пользователь ParkBack',
        email: '',
        phone: '',
        avatar: null,
      },

      isAuthenticated: false,

      // Регистрация
      register: async (userData, password) => {
        const existingAccount = await authStorage.load();

        if (existingAccount) {
          throw new Error('Аккаунт уже зарегистрирован');
        }

        const email = userData.email.trim().toLowerCase();

        const newUser = {
          id: `user-${Date.now()}`,
          name: userData.name.trim(),
          email,
          phone: userData.phone?.trim() || '',
          avatar: null,
        };

        // Сохраняем учётную запись вместе с профилем
        await authStorage.save({
          email,
          password,
          user: newUser,
        });

        set({
          user: newUser,
          isAuthenticated: true,
        });
      },

      // Вход
      login: async (email, password) => {
        const account = await authStorage.load();

        if (!account) {
          throw new Error('Аккаунт не найден. Зарегистрируйтесь.');
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (
          account.email !== normalizedEmail ||
          account.password !== password
        ) {
          throw new Error('Неверный email или пароль');
        }

        // Восстанавливаем профиль
        const currentUser = get().user;

        const restoredUser = account.user || (
          currentUser?.email === normalizedEmail
            ? currentUser
            : {
                id: `user-${Date.now()}`,
                name: 'Пользователь KOST',
                email: normalizedEmail,
                phone: '',
                avatar: null,
              }
        );

        // Обновляем старую запись, если в ней ещё нет профиля
        if (!account.user) {
          await authStorage.save({
            ...account,
            user: restoredUser,
          });
        }

        set({
          user: restoredUser,
          isAuthenticated: true,
        });
      },

      // Выход
      logout: () => {
        set({ isAuthenticated: false });
      },

      // Редактирование профиля
      updateProfile: (updatedData) => {
        const updatedUser = {
          ...get().user,
          ...updatedData,
        };

        set({
          user: updatedUser,
        });

        // Обновляем также сохранённую учётную запись
        authStorage.load()
          .then((account) => {
            if (account) {
              return authStorage.save({
                ...account,
                user: updatedUser,
              });
            }
          })
          .catch((error) => {
            console.warn(
              'Не удалось сохранить профиль:',
              error
            );
          });
      },
    }),
    {
      name: 'kost-user-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);