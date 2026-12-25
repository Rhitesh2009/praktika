import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useParkingStore } from '../store/parkingStore';
import { COLORS, SIZES } from '../constans/theme';

import AppCard from '../components/ui/AppCard';
import AppButton from '../components/ui/AppButton';
import StatusBadge from '../components/ui/StatusBadge';

export default function HistoryScreen({ navigation }) {
  const parkingHistory = useParkingStore(
    (state) => state.parkings
  );

  const renderParking = ({ item }) => {
    const date = item.createdAt
      ? new Date(item.createdAt).toLocaleString('ru-RU')
      : 'Дата неизвестна';

    const latitude = Number(item.coordinates?.latitude || 0);
    const longitude = Number(item.coordinates?.longitude || 0);

    // Сохраняем совместимость со старой структурой ParkingDetails
    const parkingForDetails = {
      ...item,
      name: item.title,
      note: item.description,
      date,
      latitude,
      longitude,
    };

    return (
      <AppCard
        style={styles.card}
        onPress={() =>
          navigation.navigate('ParkingDetails', {
            parking: parkingForDetails,
          })
        }
      >
        <View style={styles.cardContent}>
          <View style={styles.iconContainer}>
            <Ionicons
              name="car-sport"
              size={27}
              color={COLORS.primary}
            />
          </View>

          <View style={styles.info}>
            <Text style={styles.parkingName}>
              {item.title || 'Без названия'}
            </Text>

            <Text style={styles.note}>
              {item.description || 'Без заметки'}
            </Text>

            <Text style={styles.date}>
              {date}
            </Text>

            <StatusBadge status={item.status || 'pending'} />
          </View>

          <Ionicons
            name="chevron-forward"
            size={22}
            color={COLORS.inactive}
          />
        </View>
      </AppCard>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>История парковок</Text>

      <Text style={styles.subtitle}>
        Все места, которые вы сохраняли
      </Text>

      {parkingHistory.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIcon}>
            <Ionicons
              name="time-outline"
              size={50}
              color={COLORS.primary}
            />
          </View>

          <Text style={styles.emptyTitle}>
            История пока пуста
          </Text>

          <Text style={styles.emptyDescription}>
            Здесь будут отображаться все ваши сохранённые парковки.
          </Text>

          <AppButton
            title="Открыть карту"
            onPress={() => navigation.navigate('Map')}
            leftIcon={
              <Ionicons
                name="map-outline"
                size={20}
                color={COLORS.white}
              />
            }
          />
        </View>
      ) : (
        <FlatList
          data={parkingHistory}
          renderItem={renderParking}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SIZES.padding,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 20,
  },

  subtitle: {
    fontSize: 14,
    color: COLORS.secondary,
    marginTop: 8,
    marginBottom: 22,
  },

  list: {
    paddingBottom: 25,
  },

  card: {
    padding: 15,
    marginBottom: 12,
  },

  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconContainer: {
    width: 55,
    height: 55,
    borderRadius: 16,
    backgroundColor: '#EFF6FF',
justifyContent: 'center',
    alignItems: 'center',
  },

  info: {
    flex: 1,
    marginLeft: 13,
    gap: 6,
  },

  parkingName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  note: {
    fontSize: 13,
    color: COLORS.secondary,
  },

  date: {
    fontSize: 11,
    color: COLORS.inactive,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 15,
  },

  emptyIcon: {
    width: 95,
    height: 95,
    borderRadius: 28,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  emptyTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  emptyDescription: {
    fontSize: 14,
    color: COLORS.secondary,
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 10,
    marginBottom: 22,
  },
});