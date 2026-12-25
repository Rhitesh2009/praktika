import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useParkingStore } from '../store/parkingStore';
import { COLORS, SIZES } from '../constans/theme';

import AppButton from '../components/ui/AppButton';
import AppInput from '../components/ui/AppInput';
import AppCard from '../components/ui/AppCard';

export default function EditParkingScreen({ navigation, route }) {
  const { parkingId } = route.params || {};

  const parking = useParkingStore((state) =>
    state.parkings.find((item) => item.id === parkingId)
  );

  const updateParking = useParkingStore(
    (state) => state.updateParking
  );

  const [name, setName] = useState(parking?.title || '');
  const [note, setNote] = useState(parking?.description || '');

  const [country, setCountry] = useState(
    parking?.address?.country || ''
  );
  const [city, setCity] = useState(
    parking?.address?.city || ''
  );
  const [street, setStreet] = useState(
    parking?.address?.street || ''
  );
  const [building, setBuilding] = useState(
    parking?.address?.building || ''
  );

  const [priority, setPriority] = useState(
    parking?.priority || 'medium'
  );

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!parking) {
    return (
      <View style={styles.center}>
        <Ionicons
          name="alert-circle-outline"
          size={45}
          color={COLORS.secondary}
        />

        <Text style={styles.emptyText}>
          Парковка не найдена
        </Text>

        <AppButton
          title="Назад"
          onPress={() => navigation.goBack()}
          variant="primary"
        />
      </View>
    );
  }

  const handleSave = async () => {
    if (!name.trim()) {
      setError('Введите название парковки');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const fullAddress = [
        country,
        city,
        street,
        building,
      ]
        .filter(Boolean)
        .join(', ');

      await updateParking(parkingId, {
        title: name.trim(),
        description: note.trim(),

        address: {
          country: country.trim(),
          city: city.trim(),
          street: street.trim(),
          building: building.trim(),
          fullAddress,
        },

        priority,
      });

      navigation.goBack();
    } catch (e) {
      setError('Не удалось сохранить изменения');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>
        Редактирование парковки
      </Text>

      <Text style={styles.description}>
        Измени информацию о сохранённом месте парковки.
      </Text>

      <AppCard style={styles.card}>
        <Text style={styles.sectionTitle}>
          Основная информация
        </Text>

        <AppInput
          label="Название парковки"
          value={name}
          onChangeText={setName}
          placeholder="Название парковки"
        />

        <AppInput
          label="Заметка"
          value={note}
          onChangeText={setNote}
          placeholder="Например, этаж 2, место 15"
          multiline
          numberOfLines={4}
        />
      </AppCard>

      <AppCard style={styles.card}>
        <Text style={styles.sectionTitle}>
          Адрес
        </Text>

        <AppInput
          label="Страна"
          value={country}
          onChangeText={setCountry}
          placeholder="Страна"
        />

        <AppInput
          label="Город"
          value={city}
          onChangeText={setCity}
          placeholder="Город"
        />

        <AppInput
          label="Улица"
          value={street}
          onChangeText={setStreet}
          placeholder="Улица"
        />
<AppInput
          label="Дом / здание"
          value={building}
          onChangeText={setBuilding}
          placeholder="Номер дома"
        />
      </AppCard>

      <AppCard style={styles.card}>
        <Text style={styles.sectionTitle}>
          Приоритет
        </Text>

        <View style={styles.priorityContainer}>
          {[
            { value: 'low', label: 'Низкий' },
            { value: 'medium', label: 'Средний' },
            { value: 'high', label: 'Высокий' },
          ].map((item) => (
            <Text
              key={item.value}
              onPress={() => setPriority(item.value)}
              style={[
                styles.priorityOption,
                priority === item.value &&
                  styles.prioritySelected,
              ]}
            >
              {item.label}
            </Text>
          ))}
        </View>
      </AppCard>

      <AppCard style={styles.coordinates}>
        <View style={styles.coordinateRow}>
          <Ionicons
            name="location-outline"
            size={24}
            color={COLORS.primary}
          />

          <View style={styles.coordinateInfo}>
            <Text style={styles.coordinateTitle}>
              Координаты сохранены
            </Text>

            <Text style={styles.coordinateText}>
              Широта: {parking.coordinates?.latitude ?? 'Нет данных'}
            </Text>

            <Text style={styles.coordinateText}>
              Долгота: {parking.coordinates?.longitude ?? 'Нет данных'}
            </Text>
          </View>
        </View>
      </AppCard>

      {error ? (
        <Text style={styles.error}>
          {error}
        </Text>
      ) : null}

      <AppButton
        title="Сохранить изменения"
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
      />

      <AppButton
        title="Отмена"
        onPress={() => navigation.goBack()}
        variant="outline"
        size="lg"
        disabled={loading}
        style={styles.cancelButton}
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

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: 25,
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
    marginBottom: 20,
    lineHeight: 21,
  },

  card: {
    marginBottom: 15,
    padding: 16,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 15,
  },

  priorityContainer: {
    flexDirection: 'row',
    gap: 8,
  },

  priorityOption: {
    flex: 1,
    textAlign: 'center',
    overflow: 'hidden',
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: COLORS.background,
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '600',
  },

  prioritySelected: {
    backgroundColor: COLORS.primary,
    color: COLORS.white,
  },

  coordinates: {
    padding: 16,
    marginBottom: 18,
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
    marginBottom: 5,
  },

  coordinateText: {
    fontSize: 12,
    color: COLORS.secondary,
    marginTop: 3,
  },

  emptyText: {
    fontSize: 17,
    color: COLORS.text,
    marginVertical: 15,
  },

  error: {
    color: '#DC2626',
    fontSize: 13,
    marginBottom: 12,
  },

  cancelButton: {
    marginTop: 10,
},
});
