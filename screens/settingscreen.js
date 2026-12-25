import React, { useContext } from 'react';
import { ParkingContext } from '../store/ParkingContext';
import { useUserStore } from '../store/userStore';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import AppCard from '../components/ui/AppCard';
import AppButton from '../components/ui/AppButton';

export default function SettingsScreen({ navigation }) {
  const {
    savedParking,
    notificationsEnabled,
    setNotificationsEnabled,
    mapType,
    setMapType,
  } = useContext(ParkingContext);

  const user = useUserStore((state) => state.user);
  const isAuthenticated = useUserStore(
    (state) => state.isAuthenticated
  );

  const SettingRow = ({ icon, title, description, onPress }) => (
    <TouchableOpacity style={styles.row} onPress={onPress}>
      <View style={styles.rowIcon}>
        <Ionicons name={icon} size={22} color="#2563EB" />
      </View>

      <View style={styles.rowContent}>
        <Text style={styles.rowTitle}>{title}</Text>
        {description ? (
          <Text style={styles.rowDescription}>
            {description}
          </Text>
        ) : null}
      </View>

      <Ionicons
        name="chevron-forward"
        size={20}
        color="#94A3B8"
      />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Настройки</Text>
      <Text style={styles.subtitle}>
        Управление параметрами приложения
      </Text>

      {/* Основные настройки */}
      <Text style={styles.sectionTitle}>
        Основные настройки
      </Text>

      <AppCard style={styles.card}>
        <View style={styles.row}>
          <View style={styles.rowIcon}>
            <Ionicons
              name="notifications-outline"
              size={22}
              color="#2563EB"
            />
          </View>

          <View style={styles.rowContent}>
            <Text style={styles.rowTitle}>Уведомления</Text>
            <Text style={styles.rowDescription}>
              Управление уведомлениями приложения
            </Text>
          </View>

          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{
              false: '#CBD5E1',
              true: '#93C5FD',
            }}
            thumbColor={
              notificationsEnabled ? '#2563EB' : '#F8FAFC'
            }
          />
        </View>
      </AppCard>

      {/* Оформление карты */}
      <Text style={styles.sectionTitle}>
        Оформление карты
      </Text>

      <AppCard style={styles.card}>
        <Text style={styles.mapLabel}>Тип карты</Text>

        <View style={styles.mapOptions}>
          <AppButton
            title="Обычная"
            variant={mapType === 'standard' ? 'primary' : 'outline'}
            size="md"
            leftIcon={
              <Ionicons
                name="map-outline"
                size={20}
                color={
                  mapType === 'standard' ? '#FFFFFF' : '#2563EB'
                }
              />
            }
            onPress={() => setMapType('standard')}
            style={styles.mapButton}
          />

          <AppButton
            title="Спутник"
            variant={mapType === 'satellite' ? 'primary' : 'outline'}
            size="md"
            leftIcon={
              <Ionicons
                name="earth-outline"
                size={20}
                color={
                  mapType === 'satellite' ? '#FFFFFF' : '#2563EB'
                }
              />
            }
            onPress={() => setMapType('satellite')}
            style={styles.mapButton}
          />
        </View>
      </AppCard>

      {/* Аккаунт */}
      <Text style={styles.sectionTitle}>Аккаунт</Text>

      <AppCard style={styles.card}>
        <SettingRow
          icon="person-circle-outline"
          title="Мой профиль"
description={
            isAuthenticated
              ? `${user.name || 'Без имени'} · ${user.email || 'Нет почты'}`
              : 'Профиль не авторизован'
          }
          onPress={() => navigation.navigate('Profile')}
        />
      </AppCard>

      {/* Мои данные */}
      <Text style={styles.sectionTitle}>Мои данные</Text>

      <AppCard style={styles.card}>
        <SettingRow
          icon="car-outline"
          title="Моя парковка"
          description={
            savedParking
              ? savedParking.name
              : 'Парковка ещё не сохранена'
          }
          onPress={() => navigation.navigate('MyParking')}
        />

        <View style={styles.separator} />

        <SettingRow
          icon="time-outline"
          title="История парковок"
          description="Просмотр сохранённых мест"
          onPress={() => navigation.navigate('History')}
        />
      </AppCard>

      {/* О приложении */}
      <Text style={styles.sectionTitle}>О приложении</Text>

      <AppCard style={styles.card}>
        <View style={styles.row}>
          <View style={styles.rowIcon}>
            <Ionicons
              name="information-circle-outline"
              size={22}
              color="#2563EB"
            />
          </View>

          <View style={styles.rowContent}>
            <Text style={styles.rowTitle}>
              Где я припарковался?
            </Text>
            <Text style={styles.rowDescription}>
              Версия приложения 1.0.0
            </Text>
          </View>
        </View>
      </AppCard>

      <Text style={styles.footer}>
        Спасибо, что пользуетесь нашим приложением!
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 20,
  },

  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 7,
    marginBottom: 25,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 12,
    marginTop: 12,
  },

  card: {
    padding: 15,
    marginBottom: 15,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 55,
  },

  rowIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  rowContent: {
    flex: 1,
    marginLeft: 12,
  },

  rowTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
  },

  rowDescription: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },

  separator: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 12,
  },

  mapLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 15,
  },

  mapOptions: {
    flexDirection: 'row',
    gap: 12,
  },

  mapButton: {
    flex: 1,
  },

  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 10,
    marginBottom: 30,
  },
});