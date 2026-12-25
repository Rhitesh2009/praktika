import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useUserStore } from '../store/userStore';
import { COLORS, SIZES } from '../constans/theme';

import AppCard from '../components/ui/AppCard';
import AppInput from '../components/ui/AppInput';
import AppButton from '../components/ui/AppButton';

export default function ProfileScreen() {
  const user = useUserStore((state) => state.user);
  const isAuthenticated = useUserStore(
    (state) => state.isAuthenticated
  );

  const updateProfile = useUserStore(
    (state) => state.updateProfile
  );

  const logout = useUserStore((state) => state.logout);

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Обновляем поля при изменении данных в Zustand
  useEffect(() => {
    setName(user?.name || '');
    setEmail(user?.email || '');
    setPhone(user?.phone || '');
  }, [user?.name, user?.email, user?.phone]);

  const handleSave = () => {
    if (!name.trim()) {
      setError('Введите имя');
      setSuccess('');
      return;
    }

    updateProfile({
      name: name.trim(),
      phone: phone.trim(),
    });

    setError('');
    setSuccess('Данные профиля сохранены');
  };

  const handleLogout = () => {
    logout();
    setError('');
    setSuccess('');
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Ionicons
            name="person"
            size={48}
            color={COLORS.primary}
          />
        </View>

        <Text style={styles.heading}>Мой профиль</Text>

        <Text style={styles.subtitle}>
          Управление личными данными
        </Text>
      </View>

      <AppCard style={styles.card}>
        <Text style={styles.sectionTitle}>
          Личная информация
        </Text>

        <AppInput
          label="Имя"
          value={name}
          onChangeText={setName}
          placeholder="Введите имя"
        />

        <AppInput
          label="Электронная почта"
          value={email}
          onChangeText={setEmail}
          placeholder="example@mail.com"
          editable={false}
        />

        <AppInput
          label="Телефон"
          value={phone}
          onChangeText={setPhone}
          placeholder="+7 900 000-00-00"
        />
      </AppCard>

      <AppCard style={styles.statusCard}>
        <View style={styles.statusRow}>
          <Ionicons
            name={
              isAuthenticated
                ? 'checkmark-circle'
                : 'information-circle-outline'
            }
            size={23}
            color={
              isAuthenticated
                ? '#16A34A'
                : COLORS.secondary
            }
          />

          <View style={styles.statusContent}>
            <Text style={styles.statusTitle}>
              {isAuthenticated
                ? 'Вы авторизованы'
                : 'Вы не авторизованы'}
            </Text>

            <Text style={styles.statusDescription}>
              {isAuthenticated
                ? 'Профиль активен на этом устройстве'
                : 'Войдите в аккаунт через экран авторизации'}
            </Text>
          </View>
        </View>
      </AppCard>

      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : null}

      {success ? (
        <Text style={styles.success}>{success}</Text>
      ) : null}

      <AppButton
        title="Сохранить изменения"
        onPress={handleSave}
        variant="primary"
        size="lg"
        leftIcon={
          <Ionicons
name="save-outline"
            size={20}
            color={COLORS.white}
          />
        }
      />

      <AppButton
        title="Выйти из профиля"
        onPress={handleLogout}
        variant="outline"
        size="lg"
        style={styles.actionButton}
        leftIcon={
          <Ionicons
            name="log-out-outline"
            size={20}
            color={COLORS.primary}
          />
        }
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    padding: SIZES.padding || 20,
    paddingBottom: 35,
  },

  avatarContainer: {
    alignItems: 'center',
    marginBottom: 22,
    marginTop: 15,
  },

  avatar: {
    width: 95,
    height: 95,
    borderRadius: 48,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },

  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
  },

  subtitle: {
    fontSize: 14,
    color: COLORS.secondary,
    marginTop: 6,
  },

  card: {
    padding: 16,
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 15,
  },

  statusCard: {
    padding: 16,
    marginBottom: 18,
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  statusContent: {
    flex: 1,
    marginLeft: 12,
  },

  statusTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },

  statusDescription: {
    fontSize: 12,
    color: COLORS.secondary,
    marginTop: 4,
  },

  error: {
    color: '#DC2626',
    fontSize: 13,
    marginBottom: 12,
  },

  success: {
    color: '#16A34A',
    fontSize: 13,
    marginBottom: 12,
  },

  actionButton: {
    marginTop: 12,
  },
});