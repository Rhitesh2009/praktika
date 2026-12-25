import React, { useEffect, useRef, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Linking,
} from 'react-native';

import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';

import MapView, {
  Marker,
  Polyline,
} from 'react-native-maps';

import AppCard from '../components/ui/AppCard';
import AppButton from '../components/ui/AppButton';

import { getRoute } from '../services/routeApi';
import { useRouteStore } from '../store/routeStore';

export default function RouteScreen({ route, navigation }) {
  const { latitude, longitude, name } = route.params || {};

  const destinationLatitude =
    latitude != null ? Number(latitude) : null;

  const destinationLongitude =
    longitude != null ? Number(longitude) : null;

  const mapRef = useRef(null);

  const setRoute = useRouteStore(
    (state) => state.setRoute
  );

  const [userLocation, setUserLocation] = useState(null);
  const [directDistance, setDirectDistance] = useState(null);
  const [routeData, setRouteData] = useState(null);
  const [routeError, setRouteError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLocation();
  }, []);

  // Получение местоположения и построение маршрута
  const getLocation = async () => {
    try {
      setLoading(true);
      setRouteData(null);
      setRouteError(null);
      setDirectDistance(null);

      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Нет доступа к геолокации',
          'Разрешите доступ к местоположению в настройках телефона.'
        );
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const current = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      };

      setUserLocation(current);

      if (
        destinationLatitude != null &&
        destinationLongitude != null &&
        Number.isFinite(destinationLatitude) &&
        Number.isFinite(destinationLongitude)
      ) {
        const destination = {
          latitude: destinationLatitude,
          longitude: destinationLongitude,
        };

        // Расстояние по прямой
        const direct = calculateDistance(
          current.latitude,
          current.longitude,
          destination.latitude,
          destination.longitude
        );

        setDirectDistance(direct);

        // Запрос маршрута через OSRM API
        try {
          const result = await getRoute(
            current,
            destination
          );

          setRouteData(result);

          // Сохраняем маршрут в Zustand
          setRoute(
            result,
            current,
            destination
          );

        } catch (error) {
          console.warn('Ошибка OSRM API:', error);

          setRouteError(
            'Не удалось получить маршрут от сервера. Попробуйте обновить данные.'
          );
        }
      }
    } catch (error) {
      Alert.alert(
        'Ошибка',
        'Не удалось определить местоположение.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Расстояние по прямой
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const toRadians = (value) => value * Math.PI / 180;

    const earthRadius = 6371000;

    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2;

    const c = 2 * Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a)
    );

    return earthRadius * c;
  };

  // Открытие пешей навигации
  const openMaps = async () => {
    if (
      destinationLatitude == null ||
      destinationLongitude == null
    ) {
      Alert.alert(
'Ошибка',
        'Координаты парковки не найдены.'
      );
      return;
    }

    const url =
      `https://www.google.com/maps/dir/?api=1&destination=${destinationLatitude},${destinationLongitude}&travelmode=walking`;

    try {
      await Linking.openURL(url);
    } catch (error) {
      Alert.alert(
        'Ошибка',
        'Не удалось открыть Google Maps.'
      );
    }
  };

  // Форматирование расстояния
  const formatDistance = (meters) => {
    if (meters < 1000) {
      return `${Math.round(meters)} м`;
    }

    return `${(meters / 1000).toFixed(2)} км`;
  };

  // Форматирование времени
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

  // При получении маршрута показываем весь путь на карте
  useEffect(() => {
    if (
      routeData?.geometry?.coordinates &&
      userLocation &&
      mapRef.current
    ) {
      const coordinates = routeData.geometry.coordinates.map(
        ([longitude, latitude]) => ({
          latitude,
          longitude,
        })
      );

      mapRef.current.fitToCoordinates(
        [
          userLocation,
          {
            latitude: destinationLatitude,
            longitude: destinationLongitude,
          },
          ...coordinates,
        ],
        {
          edgePadding: {
            top: 50,
            right: 50,
            bottom: 50,
            left: 50,
          },
          animated: true,
        }
      );
    }
  }, [routeData, userLocation]);

  // Если координаты парковки отсутствуют
  if (
    destinationLatitude == null ||
    destinationLongitude == null ||
    !Number.isFinite(destinationLatitude) ||
    !Number.isFinite(destinationLongitude)
  ) {
    return (
      <View style={styles.center}>
        <Ionicons
          name="alert-circle-outline"
          size={55}
          color="#DC2626"
        />

        <Text style={styles.title}>
          Парковка не найдена
        </Text>

        <Text style={styles.description}>
          Вернитесь на экран «Моя парковка» и попробуйте снова.
        </Text>

        <AppButton
          title="Назад"
          onPress={() => navigation.goBack()}
          variant="primary"
          size="lg"
          style={styles.fullButton}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* Заголовок */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons
            name="arrow-back"
            size={26}
            color="#1E293B"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Маршрут к автомобилю
        </Text>

        <View style={{ width: 26 }} />
      </View>

      {/* Настоящая карта */}
      <View style={styles.mapContainer}>
        {userLocation ? (
          <MapView
            ref={mapRef}
            style={styles.map}
            initialRegion={{
              latitude:
                (userLocation.latitude + destinationLatitude) / 2,

              longitude:
                (userLocation.longitude + destinationLongitude) / 2,

              latitudeDelta: Math.max(
                Math.abs(
                  userLocation.latitude - destinationLatitude
                ) * 1.5,
                0.01
              ),

              longitudeDelta: Math.max(
                Math.abs(
                  userLocation.longitude - destinationLongitude
                ) * 1.5,
                0.01
              ),
            }}
            showsUserLocation
            showsCompass
            showsMyLocationButton
          >
            {/* Текущее местоположение */}
            <Marker
              coordinate={userLocation}
title="Моё местоположение"
              description="Вы находитесь здесь"
              pinColor="green"
            />

            {/* Место парковки */}
            <Marker
              coordinate={{
                latitude: destinationLatitude,
                longitude: destinationLongitude,
              }}
              title={name || 'Моя парковка'}
              description="Здесь находится автомобиль"
            >
              <View style={styles.carMarker}>
                <Ionicons
                  name="car"
                  size={25}
                  color="#FFFFFF"
                />
              </View>
            </Marker>

            {/* Линия маршрута от OSRM */}
            {routeData?.geometry?.coordinates && (
              <Polyline
                coordinates={routeData.geometry.coordinates.map(
                  ([longitude, latitude]) => ({
                    latitude,
                    longitude,
                  })
                )}
                strokeColor="#2563EB"
                strokeWidth={5}
              />
            )}
          </MapView>
        ) : (
          <View style={styles.mapLoading}>
            <ActivityIndicator
              size="large"
              color="#2563EB"
            />

            <Text style={styles.mapLoadingText}>
              Определяем местоположение...
            </Text>
          </View>
        )}
      </View>

      {/* Информация о маршруте */}
      <AppCard style={styles.card}>
        <View style={styles.destinationIcon}>
          <Ionicons
            name="car-sport"
            size={30}
            color="#2563EB"
          />
        </View>

        <Text style={styles.destinationLabel}>
          Пункт назначения
        </Text>

        <Text style={styles.destinationName}>
          {name || 'Моя парковка'}
        </Text>

        <View style={styles.separator} />

        <Text style={styles.distanceLabel}>
          Расстояние по дороге
        </Text>

        {loading ? (
          <ActivityIndicator
            size="large"
            color="#2563EB"
          />
        ) : routeData ? (
          <>
            <Text style={styles.distanceValue}>
              {formatDistance(routeData.distance)}
            </Text>

            <View style={styles.timeRow}>
              <Ionicons
                name="time-outline"
                size={20}
                color="#64748B"
              />

              <Text style={styles.timeText}>
                Примерно {formatDuration(routeData.duration)}
              </Text>
            </View>
          </>
        ) : (
          <Text style={styles.distanceValue}>
            Не определено
          </Text>
        )}

        {routeError && (
          <Text style={styles.errorText}>
            {routeError}
          </Text>
        )}

        {directDistance !== null && (
          <Text style={styles.coordinates}>
            По прямой: {formatDistance(directDistance)}
          </Text>
        )}

        <Text style={styles.coordinates}>
          Координаты: {destinationLatitude.toFixed(5)},{' '}
          {destinationLongitude.toFixed(5)}
        </Text>
      </AppCard>

      {/* Пешая навигация */}
      <AppButton
        title="Построить пеший маршрут"
        onPress={openMaps}
        variant="primary"
        size="lg"
        leftIcon={
          <Ionicons
            name="navigate-outline"
            size={22}
            color="#FFFFFF"
          />
        }
        style={styles.fullButton}
      />

      {/* Обновление местоположения */}
      <AppButton
        title="Обновить местоположение"
        onPress={getLocation}
        variant="outline"
        size="md"
        loading={loading}
        leftIcon={
          <Ionicons
            name="refresh-outline"
            size={20}
            color="#2563EB"
          />
        }
        style={styles.refreshButton}
      />

    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 24,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  mapContainer: {
    height: 260,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#EFF6FF',
  },

  map: {
    width: '100%',
    height: '100%',
  },

  mapLoading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  mapLoadingText: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 12,
  },

  carMarker: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },

  card: {
    padding: 20,
    marginTop: 18,
    marginBottom: 15,
  },

  destinationIcon: {
    width: 55,
    height: 55,
    borderRadius: 17,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  destinationLabel: {
    fontSize: 13,
    color: '#64748B',
  },

  destinationName: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 5,
  },

  separator: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 18,
  },

  distanceLabel: {
    fontSize: 14,
    color: '#64748B',
  },

  distanceValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2563EB',
    marginTop: 8,
  },

  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },

  timeText: {
    fontSize: 15,
    color: '#64748B',
    marginLeft: 7,
  },

  errorText: {
    fontSize: 13,
    color: '#DC2626',
    marginTop: 10,
  },

  coordinates: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 10,
  },

  fullButton: {
    width: '100%',
  },

  refreshButton: {
    marginTop: 12,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 30,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 15,
  },

  description: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
});