import React, { useContext, useEffect, useRef, useState } from 'react';
import { ParkingContext } from '../store/ParkingContext';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';

import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '../constans/theme';

export default function MapScreen({ navigation }) {
  const mapRef = useRef(null);

  const [userLocation, setUserLocation] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [locationPermission, setLocationPermission] = useState(false);

  const { mapType } = useContext(ParkingContext);

  const [region, setRegion] = useState(null);

  // Получение местоположения
  const getUserLocation = async () => {
    try {
      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (!permission.granted) {
        setLocationPermission(false);

        Alert.alert(
          'Нет доступа к геолокации',
          'Разрешите приложению доступ к местоположению в настройках телефона.'
        );

        return;
      }

      setLocationPermission(true);

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const coordinates = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      };

      setUserLocation(coordinates);

      const newRegion = {
        ...coordinates,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      };

      setRegion(newRegion);

      mapRef.current?.animateToRegion(newRegion, 1000);

    } catch (error) {
      Alert.alert('Ошибка', 'Не удалось определить местоположение.');
    }
  };

  useEffect(() => {
    getUserLocation();
  }, []);

  // Выбор места касанием карты
  const handleMapPress = (event) => {
    setSelectedLocation(event.nativeEvent.coordinate);
  };

  // Переход к текущему местоположению
  const centerOnUser = () => {
    if (!userLocation) {
      getUserLocation();
      return;
    }

    mapRef.current?.animateToRegion({
      ...userLocation,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    }, 800);
  };

  // Сохранение выбранных координат
  const saveParking = () => {
    if (!selectedLocation) {
      Alert.alert(
        'Выберите место',
        'Нажмите на карту в том месте, где припаркован автомобиль.'
      );

      return;
    }

    navigation.navigate('SaveParking', {
      latitude: selectedLocation.latitude,
      longitude: selectedLocation.longitude,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {!region ? (
        <View style={styles.loadingMap}>
          <Text>Определяем местоположение...</Text>
        </View>
      ) : (
        <MapView
          ref={mapRef}
          style={styles.map}
          initialRegion={region}
          onPress={handleMapPress}
          showsUserLocation={locationPermission}
          showsMyLocationButton={false}
          showsCompass={true}
          showsScale={true}
          zoomEnabled={true}
          scrollEnabled={true}
          rotateEnabled={true}
          pitchEnabled={true}
          mapType={mapType}
        >
          {selectedLocation && (
            <Marker
              coordinate={selectedLocation}
              title="Место парковки"
              description="Здесь будет сохранён автомобиль"
              pinColor="#2563EB"
              draggable
              onDragEnd={(event) =>
                setSelectedLocation(event.nativeEvent.coordinate)
              }
            />
          )}
        </MapView>
      )}

      {/* Шапка ParkBack */}
      <View style={styles.topPanel}>
        <View style={styles.logoContainer}>
          <View style={styles.logoIcon}>
            <Ionicons
              name="car-sport"
size={27}
              color="#FFFFFF"
            />
          </View>

          <View>
            <Text style={styles.logoText}>
              ParkBack
            </Text>

            <Text style={styles.logoSubtitle}>
              Всегда помни, где припарковался
            </Text>
          </View>
        </View>
      </View>

      {/* Кнопка определения местоположения */}
      <TouchableOpacity
        style={styles.gpsButton}
        onPress={centerOnUser}
      >
        <Ionicons
          name="locate"
          size={25}
          color={COLORS.primary}
        />
      </TouchableOpacity>

      {/* Нижняя карточка */}
      <View style={styles.bottomCard}>
        <View style={styles.cardIcon}>
          <Ionicons
            name="car-outline"
            size={28}
            color={COLORS.primary}
          />
        </View>

        <Text style={styles.cardTitle}>
          {selectedLocation
            ? 'Место выбрано!'
            : 'Где припаркован автомобиль?'}
        </Text>

        <Text style={styles.cardDescription}>
          {selectedLocation
            ? 'Можете сохранить выбранные координаты автомобиля.'
            : 'Нажмите на карту и отметьте место, где оставили автомобиль.'}
        </Text>

        <TouchableOpacity
          style={styles.saveButton}
          onPress={saveParking}
        >
          <Ionicons
            name="location"
            size={20}
            color="#FFFFFF"
          />

          <Text style={styles.saveButtonText}>
            Сохранить парковку
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  map: {
    flex: 1,
  },

  loadingMap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },

  // Верхняя панель
  topPanel: {
    position: 'absolute',
    top: 15,
    left: 18,
    right: 18,
  },

  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 17,
    elevation: 5,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.12,
    shadowRadius: 5,
  },

  logoIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 11,
  },

  logoText: {
    fontSize: 21,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  logoSubtitle: {
    fontSize: 10,
    color: COLORS.secondary,
    marginTop: 2,
  },

  gpsButton: {
    position: 'absolute',
    right: 20,
    bottom: 230,
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },

  bottomCard: {
    position: 'absolute',
    bottom: 15,
    left: 15,
    right: 15,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 20,
    alignItems: 'center',
    elevation: 8,
  },

  cardIcon: {
    width: 55,
    height: 55,
    borderRadius: 18,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 8,
  },

  cardDescription: {
    fontSize: 14,
    color: COLORS.secondary,
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 18,
  },

  saveButton: {
    width: '100%',
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 9,
  },
});