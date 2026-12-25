import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { COLORS, SIZES } from '../constans/theme';

import AppCard from '../components/ui/AppCard';
import AppButton from '../components/ui/AppButton';

console.log('AppButton:', typeof AppButton);
console.log('AppInput:', typeof AppInput);
console.log('Ionicons:', typeof Ionicons);

export default function ParkingDetailsScreen({ navigation, route }) {
  const parking = route.params?.parking;

  if (!parking) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons
          name="alert-circle-outline"
          size={55}
          color={COLORS.danger}
        />

        <Text style={styles.emptyTitle}>
          Данные парковки не найдены
        </Text>

        <AppButton
          title="Вернуться назад"
          onPress={() => navigation.goBack()}
          variant="outline"
          style={styles.backButton}
        />
      </View>
    );
  }

  const handleRoute = () => {
    navigation.navigate('Route', {
      latitude: parking.latitude,
      longitude: parking.longitude,
      name: parking.name,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Детали парковки
      </Text>

      <Text style={styles.description}>
        Полная информация о сохранённом месте автомобиля.
      </Text>

      <AppCard style={styles.card}>
        <View style={styles.titleRow}>
          <View style={styles.carIcon}>
            <Ionicons
              name="car"
              size={30}
              color={COLORS.primary}
            />
          </View>

          <View style={styles.nameContainer}>
            <Text style={styles.parkingName}>
              {parking.name}
            </Text>

            <Text style={styles.parkingDate}>
              {parking.date}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Ionicons
            name="location-outline"
            size={22}
            color={COLORS.primary}
          />

          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>
              Координаты
            </Text>

            <Text style={styles.infoText}>
              Широта: {parking.latitude.toFixed(6)}
            </Text>

            <Text style={styles.infoText}>
              Долгота: {parking.longitude.toFixed(6)}
            </Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Ionicons
            name="document-text-outline"
            size={22}
            color={COLORS.primary}
          />

          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>
              Заметка
            </Text>

            <Text style={styles.infoText}>
              {parking.note || 'Заметка отсутствует'}
            </Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Ionicons
            name="calendar-outline"
            size={22}
            color={COLORS.primary}
          />

          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>
              Дата сохранения
            </Text>

            <Text style={styles.infoText}>
              {parking.date}
            </Text>
          </View>
        </View>
      </AppCard>

      <AppButton
        title="Построить маршрут"
        onPress={handleRoute}
        size="lg"
        leftIcon={
          <Ionicons
            name="navigate-outline"
            size={21}
            color={COLORS.white}
          />
        }
        style={styles.routeButton}
      />

      <AppButton
        title="Назад к истории"
        variant="outline"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SIZES.padding,
  },

  heading: {
    fontSize: 23,
    fontWeight: '700',
    color: COLORS.text,
marginBottom: 8,
  },

  description: {
    fontSize: 14,
    color: COLORS.secondary,
    lineHeight: 21,
    marginBottom: 20,
  },

  card: {
    marginBottom: 25,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  carIcon: {
    width: 55,
    height: 55,
    borderRadius: 14,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },

  nameContainer: {
    flex: 1,
  },

  parkingName: {
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.text,
  },

  parkingDate: {
    fontSize: 12,
    color: COLORS.secondary,
    marginTop: 5,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 20,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },

  infoContent: {
    marginLeft: 12,
    flex: 1,
  },

  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 5,
  },

  infoText: {
    fontSize: 13,
    color: COLORS.secondary,
    lineHeight: 20,
  },

  routeButton: {
    marginBottom: 12,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: 25,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 15,
    textAlign: 'center',
  },

  backButton: {
    marginTop: 20,
    minWidth: 180,
  },
});