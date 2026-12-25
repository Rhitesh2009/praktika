import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useParkingStore } from '../store/parkingStore';
import { COLORS, SIZES } from '../constans/theme';

import AppButton from '../components/ui/AppButton';
import AppInput from '../components/ui/AppInput';
import AppCard from '../components/ui/AppCard';

export default function SaveParkingScreen({ navigation, route }) {
  const addParking = useParkingStore(
    (state) => state.addParking
  );

  const latitude = route.params?.latitude;
  const longitude = route.params?.longitude;

  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) {
      setError('Введите название парковки');
      return;
    }

    if (latitude == null || longitude == null) {
      setError('Не удалось получить координаты парковки');
      return;
    }

    try {
      setLoading(true);
      setError('');

      await addParking({
        title: name.trim(),
        description: note.trim(),

        coordinates: {
          latitude,
          longitude,
        },

        status: 'completed',

        address: {
          country: '',
          city: '',
          street: '',
          building: '',
          fullAddress: '',
        },

        client: {
          name: '',
          phone: '',
          email: '',
        },

        priority: 'medium',

        photos: [],
      });

      navigation.replace('MyParking');
    } catch (error) {
      setError('Не удалось сохранить парковку');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Сохранить парковку</Text>

      <Text style={styles.description}>
        Укажи название и добавь заметку, чтобы легко найти автомобиль.
      </Text>

      <AppInput
        label="Название парковки"
        value={name}
        onChangeText={(value) => {
          setName(value);
          if (error) setError('');
        }}
        placeholder="Например, Парковка у дома"
        icon={
          <Ionicons
            name="car-outline"
            size={20}
            color={COLORS.secondary}
          />
        }
      />

      <AppInput
        label="Заметка"
        value={note}
        onChangeText={setNote}
        placeholder="Например, этаж 2, место 15"
        multiline
        numberOfLines={4}
      />

      <AppCard style={styles.coordinates}>
        <View style={styles.coordinateRow}>
          <Ionicons
            name="location"
            size={25}
            color={COLORS.primary}
          />

          <View style={styles.coordinateInfo}>
            <Text style={styles.coordinateTitle}>
              Координаты парковки
            </Text>

            <Text style={styles.coordinateText}>
              Широта: {latitude != null ? latitude.toFixed(6) : 'Нет данных'}
            </Text>

            <Text style={styles.coordinateText}>
              Долгота: {longitude != null ? longitude.toFixed(6) : 'Нет данных'}
            </Text>
          </View>
        </View>
      </AppCard>

      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : null}

      <AppButton
        title="Сохранить парковку"
        onPress={handleSave}
        variant="primary"
        size="lg"
        loading={loading}
        disabled={loading}
        leftIcon={
          <Ionicons
            name="checkmark-circle-outline"
            size={21}
            color={COLORS.white}
          />
        }
        style={styles.saveButton}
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
    marginBottom: 25,
    lineHeight: 21,
  },

  coordinates: {
    marginTop: 10,
    padding: 0,
    backgroundColor: '#EFF6FF',
    elevation: 0,
    shadowOpacity: 0,
  },

  coordinateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  coordinateInfo: {
    marginLeft: 12,
    flex: 1,
  },

  coordinateTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },

  coordinateText: {
    fontSize: 12,
    color: COLORS.secondary,
    marginTop: 4,
  },

  error: {
    color: COLORS.danger,
    fontSize: 13,
    marginTop: 12,
  },

  saveButton: {
    marginTop: 30,
  },
});