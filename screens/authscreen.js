import React, { useState } from 'react';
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

export default function AuthScreen() {
  const register = useUserStore((state) => state.register);
  const login = useUserStore((state) => state.login);

  const [mode, setMode] = useState('login');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleAuth = async () => {
    setError('');
    setSuccess('');

    if (!email.trim() || !email.includes('@')) {
      setError('Введите корректную электронную почту');
      return;
    }

    if (!password) {
      setError('Введите пароль');
      return;
    }

    try {
      if (mode === 'register') {
        if (!name.trim()) {
          setError('Введите имя');
          return;
        }

        if (password.length < 6) {
          setError('Пароль должен содержать минимум 6 символов');
          return;
        }

        await register(
          {
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
          },
          password
        );

        setSuccess('Аккаунт успешно создан');
      } else {
        await login(email, password);
        setSuccess('Вход выполнен');
      }
    } catch (err) {
      setError(err.message || 'Произошла ошибка');
    }
  };

  const changeMode = () => {
    setMode(mode === 'login' ? 'register' : 'login');
    setError('');
    setSuccess('');
    setPassword('');
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <View style={styles.logo}>
          <Ionicons
            name="car-sport"
            size={48}
            color={COLORS.primary}
          />
        </View>

        <Text style={styles.title}>ParkBack</Text>

        <Text style={styles.subtitle}>
          {mode === 'login'
            ? 'Войдите в свой аккаунт'
            : 'Создайте свой аккаунт'}
        </Text>
      </View>

      <AppCard style={styles.card}>
        <Text style={styles.sectionTitle}>
          {mode === 'login' ? 'Авторизация' : 'Регистрация'}
        </Text>

        {mode === 'register' && (
          <>
            <AppInput
              label="Имя"
              value={name}
              onChangeText={setName}
              placeholder="Введите имя"
            />

            <AppInput
              label="Телефон"
              value={phone}
              onChangeText={setPhone}
              placeholder="+7 900 000-00-00"
            />
          </>
        )}

        <AppInput
          label="Электронная почта"
          value={email}
          onChangeText={setEmail}
          placeholder="example@mail.com"
        />

        <AppInput
          label="Пароль"
          value={password}
          onChangeText={setPassword}
          placeholder="Введите пароль"
          secureTextEntry
        />

        {error ? (
          <Text style={styles.error}>{error}</Text>
        ) : null}

        {success ? (
          <Text style={styles.success}>{success}</Text>
        ) : null}

        <AppButton
          title={
            mode === 'login'
              ? 'Войти'
              : 'Зарегистрироваться'
          }
          onPress={handleAuth}
          variant="primary"
          size="lg"
          leftIcon={
            <Ionicons
              name={
                mode === 'login'
? 'log-in-outline'
                  : 'person-add-outline'
              }
              size={20}
              color={COLORS.white}
            />
          }
        />

        <AppButton
          title={
            mode === 'login'
              ? 'Создать аккаунт'
              : 'У меня уже есть аккаунт'
          }
          onPress={changeMode}
          variant="outline"
          size="lg"
          style={styles.secondaryButton}
        />
      </AppCard>

      <Text style={styles.footer}>
        ParkBack — Всегда помни, где припарковался
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: SIZES.padding || 20,
    paddingBottom: 35,
  },

  header: {
    alignItems: 'center',
    marginBottom: 28,
  },

  logo: {
    width: 90,
    height: 90,
    borderRadius: 28,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.text,
  },

  subtitle: {
    fontSize: 14,
    color: COLORS.secondary,
    marginTop: 7,
  },

  card: {
    padding: 18,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 18,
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

  secondaryButton: {
    marginTop: 12,
  },

  footer: {
    textAlign: 'center',
    color: COLORS.secondary,
    fontSize: 12,
    marginTop: 25,
  },
});