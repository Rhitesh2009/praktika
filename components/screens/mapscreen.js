import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';

export default function MapScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Карта */}
      <View style={styles.map}>
        {/* Парковые зоны */}
        <View style={styles.park1} />
        <View style={styles.park2} />
        <View style={styles.park3} />

        {/* Дороги */}
        <View style={styles.road1} />
        <View style={styles.road2} />
        <View style={styles.road3} />
        <View style={styles.road4} />
        <View style={styles.road5} />

        {/* Названия районов */}
        <Text style={styles.mapLabel1}>PRESNENSKY</Text>
        <Text style={styles.mapLabel2}>ARBAT</Text>
        <Text style={styles.mapLabel3}>MOSCOW</Text>

        {/* Заголовок */}
        <Text style={styles.header}>
          Где я припарковался?
        </Text>

        {/* Текущее местоположение */}
        <View style={styles.locationMarker}>
          <View style={styles.locationDot} />
        </View>

        {/* Автомобиль */}
        <View style={styles.carMarker}>
          <Ionicons name="car" size={27} color="#FFFFFF" />
        </View>

        {/* Кнопка GPS */}
        <TouchableOpacity style={styles.gpsButton}>
          <Ionicons name="locate" size={23} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* Нижняя карточка */}
      <View style={styles.bottomCard}>
        <Text style={styles.cardTitle}>
          Ваш автомобиль ещё не сохранён
        </Text>

        <Text style={styles.cardDescription}>
          Отметьте место парковки, чтобы легко
          вернуться к машине.
        </Text>

        <TouchableOpacity
          style={styles.saveButton}
          onPress={() => navigation.navigate('SaveParking')}
        >
          <Ionicons name="add" size={20} color="#FFFFFF" />
          <Text style={styles.saveButtonText}>
            Сохранить парковку
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EEF4',
  },

  map: {
    flex: 1,
    backgroundColor: '#E9EFF4',
    overflow: 'hidden',
  },

  park1: {
    position: 'absolute',
    width: 110,
    height: 150,
    backgroundColor: '#CDE8D0',
    borderRadius: 35,
    top: 180,
    left: -25,
    transform: [{ rotate: '-25deg' }],
  },

  park2: {
    position: 'absolute',
    width: 90,
    height: 120,
    backgroundColor: '#D5EBD7',
    borderRadius: 25,
    top: 40,
    right: 25,
  },

  park3: {
    position: 'absolute',
    width: 130,
    height: 90,
    backgroundColor: '#D5EBD7',
    borderRadius: 30,
    bottom: 150,
    right: -25,
  },

  road1: {
    position: 'absolute',
    width: '120%',
    height: 13,
    backgroundColor: '#FFFFFF',
    top: '25%',
    left: -20,
    transform: [{ rotate: '25deg' }],
  },

  road2: {
    position: 'absolute',
    width: '120%',
    height: 12,
    backgroundColor: '#FFFFFF',
    top: '50%',
    left: -20,
    transform: [{ rotate: '-35deg' }],
  },

  road3: {
    position: 'absolute',
    width: 12,
    height: '120%',
    backgroundColor: '#FFFFFF',
    left: '30%',
    top: -30,
    transform: [{ rotate: '15deg' }],
  },

  road4: {
    position: 'absolute',
    width: 12,
    height: '120%',
    backgroundColor: '#FFFFFF',
    right: '25%',
    top: -30,
    transform: [{ rotate: '-20deg' }],
  },

  road5: {
    position: 'absolute',
    width: '120%',
    height: 7,
    backgroundColor: '#FFFFFF',
    top: '70%',
    left: -20,
  },

 mapLabel1: {
  position: 'absolute',
  top: '25%',
  right: 20,
  color: '#91A0AD',
  fontSize: 10,
},

mapLabel2: {
  position: 'absolute',
  top: '42%',
  left: 30,
  color: '#91A0AD',
  fontSize: 11,
},

mapLabel3: {
  position: 'absolute',
  top: '43%',
  alignSelf: 'center',
  color: '#263445',
  fontSize: 16,
  fontWeight: '600',
},

  header: {
    position: 'absolute',
    top: 15,
    left: 20,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  locationMarker: {
    position: 'absolute',
    top: '60%',
    left: '25%',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  locationDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
  },

  carMarker: {
    position: 'absolute',
    top: '48%',
    right: '17%',
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },

  gpsButton: {
    position: 'absolute',
    right: 18,
    top: 75,
    width: 45,
    height: 45,
    backgroundColor: '#FFFFFF',
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },

  bottomCard: {
    position: 'absolute',
    bottom: 16,
    left: 15,
    right: 15,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    elevation: 5,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 6,
  },

  cardDescription: {
    fontSize: 12,
    color: COLORS.secondary,
    lineHeight: 18,
    marginBottom: 14,
  },

  saveButton: {
    height: 46,
    backgroundColor: COLORS.primary,
    borderRadius: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  
});
