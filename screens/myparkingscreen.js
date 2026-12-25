import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useParkingStore } from '../store/parkingStore';
import { useRouteStore } from '../store/routeStore';

import { COLORS, SIZES } from '../constans/theme';

import AppButton from '../components/ui/AppButton';
import AppCard from '../components/ui/AppCard';
import StatusBadge from '../components/ui/StatusBadge';

export default function MyParkingScreen({ navigation }) {
  const savedParking = useParkingStore((state) =>
    state.parkings.find(
      (parking) => parking.id === state.savedParkingId
    ) || null
  );

  const routeData = useRouteStore(
    (state) => state.routeData
  );

  const routeDestination = useRouteStore(
    (state) => state.destination
  );

  const deleteParking = useParkingStore(
    (state) => state.deleteParking
  );

  const handleDelete = () => {
    Alert.alert(
      'Удалить парковку?',
      'Ты действительно хочешь удалить сохранённую парковку? Это действие нельзя отменить.',
      [
        {
          text: 'Отмена',
          style: 'cancel',
        },
        {
          text: 'Удалить',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteParking(savedParking.id);
            } catch (error) {
              Alert.alert(
                'Ошибка',
                'Не удалось удалить парковку.'
              );
            }
          },
        },
      ]
    );
  };

  if (!savedParking) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons
          name="car-outline"
          size={65}
          color={COLORS.inactive}
        />

        <Text style={styles.emptyTitle}>
          Парковка не сохранена
        </Text>

        <Text style={styles.emptyDescription}>
          Выбери место на карте и сохрани парковку,
          чтобы быстро найти свой автомобиль.
        </Text>

        <AppButton
          title="Открыть карту"
          onPress={() => navigation.navigate('MainTabs', {
            screen: 'Map',
          })}
          leftIcon={
            <Ionicons
              name="map-outline"
              size={20}
              color={COLORS.white}
            />
          }
          style={styles.emptyButton}
        />
      </View>
    );
  }

  const latitude = Number(
    savedParking.coordinates?.latitude || 0
  );

  const longitude = Number(
    savedParking.coordinates?.longitude || 0
  );

  const savedDate = savedParking.createdAt
    ? new Date(savedParking.createdAt).toLocaleString('ru-RU')
    : 'Дата неизвестна';

  const parkingForNavigation = {
    ...savedParking,
    name: savedParking.title,
    latitude,
    longitude,
  };

  // Проверяем, относится ли маршрут к этой парковке
  const hasRoute =
    routeData &&
    routeDestination &&
    Math.abs(routeDestination.latitude - latitude) < 0.00001 &&
    Math.abs(routeDestination.longitude - longitude) < 0.00001;

  const formatDistance = (meters) => {
    if (meters < 1000) {
      return `${Math.round(meters)} м`;
    }

    return `${(meters / 1000).toFixed(2)} км`;
  };

  const formatDuration = (seconds) => {
    const minutes = Math.round(seconds / 60);

    if (minutes < 60) {
      return `${minutes} мин`;
    }

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return remainingMinutes > 0
      ? `${hours} ч ${remainingMinutes} мин`
      : `${hours} ч`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Моя парковка
      </Text>

      <Text style={styles.description}>
        Здесь хранится информация о последнем сохранённом месте автомобиля.
      </Text>

      <AppCard style={styles.parkingCard}>
        <View style={styles.cardHeader}>
          <View style={styles.carIcon}>
            <Ionicons
              name="car"
              size={27}
color={COLORS.primary}
            />
          </View>

          <View style={styles.nameContainer}>
            <Text style={styles.parkingName}>
              {savedParking.title}
            </Text>

            <Text style={styles.parkingDate}>
              Сохранено: {savedDate}
            </Text>

            <StatusBadge
              status={savedParking.status || 'completed'}
            />
          </View>
        </View>

        <View style={styles.divider} />

        {/* Координаты парковки */}
        <View style={styles.infoRow}>
          <Ionicons
            name="location-outline"
            size={20}
            color={COLORS.primary}
          />

          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>
              Координаты
            </Text>

            <Text style={styles.infoText}>
              {latitude.toFixed(6)}, {longitude.toFixed(6)}
            </Text>
          </View>
        </View>

        {/* Заметка */}
        <View style={styles.infoRow}>
          <Ionicons
            name="document-text-outline"
            size={20}
            color={COLORS.primary}
          />

          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>
              Заметка
            </Text>

            <Text style={styles.infoText}>
              {savedParking.description || 'Заметка отсутствует'}
            </Text>
          </View>
        </View>

        {/* Данные маршрута из API */}
        {hasRoute && (
          <>
            <View style={styles.divider} />

            <View style={styles.infoRow}>
              <Ionicons
                name="navigate-circle-outline"
                size={23}
                color={COLORS.primary}
              />

              <View style={styles.infoContent}>
                <Text style={styles.infoTitle}>
                  Последний рассчитанный маршрут
                </Text>

                <Text style={styles.infoText}>
                  Расстояние: {formatDistance(routeData.distance)}
                </Text>

                <Text style={styles.infoText}>
                  Время в пути: {formatDuration(routeData.duration)}
                </Text>
              </View>
            </View>
          </>
        )}

      </AppCard>

      <AppButton
        title="Показать на карте"
        onPress={() => navigation.navigate('MainTabs', {
          screen: 'Map',
          params: {
            selectedParking: parkingForNavigation,
          },
        })}
        leftIcon={
          <Ionicons
            name="map-outline"
            size={20}
            color={COLORS.white}
          />
        }
        style={styles.actionButton}
      />

      <AppButton
        title="Построить маршрут"
        variant="outline"
        onPress={() => navigation.navigate('Route', {
          latitude,
          longitude,
          name: savedParking.title,
        })}
        leftIcon={
          <Ionicons
            name="navigate-outline"
            size={20}
            color={COLORS.primary}
          />
        }
        style={styles.actionButton}
      />

      <AppButton
        title="Редактировать"
        variant="outline"
        onPress={() => navigation.navigate('EditParking', {
          parkingId: savedParking.id,
        })}
        leftIcon={
          <Ionicons
            name="create-outline"
            size={20}
            color={COLORS.primary}
          />
        }
        style={styles.actionButton}
      />

      <AppButton
        title="Удалить парковку"
        variant="outline"
        onPress={handleDelete}
        leftIcon={
          <Ionicons
            name="trash-outline"
            size={20}
            color="#DC2626"
          />
        }
        style={styles.deleteButton}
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

  parkingCard: {
    marginBottom: 22,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  carIcon: {
    width: 52,
    height: 52,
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
    fontSize: 18,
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
    marginVertical: 18,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 17,
  },

  infoContent: {
    marginLeft: 12,
    flex: 1,
  },

  infoTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },

  infoText: {
    fontSize: 13,
    color: COLORS.secondary,
    marginTop: 4,
  },

  actionButton: {
    marginBottom: 12,
  },

  deleteButton: {
    marginBottom: 12,
    borderColor: '#DC2626',
  },

  emptyContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 18,
  },

  emptyDescription: {
    fontSize: 14,
    color: COLORS.secondary,
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 10,
  },

  emptyButton: {
    marginTop: 25,
    minWidth: 200,
  },
});