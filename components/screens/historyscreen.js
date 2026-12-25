import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ParkingContext } from '../store/ParkingContext';
import { COLORS, SIZES } from '../constans/theme';

import AppCard from '../components/ui/AppCard';

export default function HistoryScreen({ navigation }) {
  const { parkingHistory } = useContext(ParkingContext);

  const renderParking = ({ item }) => (
    <AppCard
      style={styles.card}
      onPress={() => navigation.navigate('ParkingDetails', {
        parking: item,
      })}
    >
      <View style={styles.cardHeader}>
        <View style={styles.iconContainer}>
          <Ionicons
            name="car-outline"
            size={24}
            color={COLORS.primary}
          />
        </View>

        <View style={styles.nameContainer}>
          <Text style={styles.parkingName}>
            {item.name}
          </Text>

          <Text style={styles.date}>
            {item.date}
          </Text>
        </View>

        <Ionicons
          name="chevron-forward"
          size={21}
          color={COLORS.inactive}
        />
      </View>

      <View style={styles.divider} />

      <View style={styles.infoRow}>
        <Ionicons
          name="location-outline"
          size={17}
          color={COLORS.secondary}
        />

        <Text style={styles.infoText}>
          {item.latitude.toFixed(6)}, {item.longitude.toFixed(6)}
        </Text>
      </View>

      {item.note ? (
        <View style={styles.infoRow}>
          <Ionicons
            name="document-text-outline"
            size={17}
            color={COLORS.secondary}
          />

          <Text style={styles.infoText} numberOfLines={2}>
            {item.note}
          </Text>
        </View>
      ) : null}
    </AppCard>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        История парковок
      </Text>

      <Text style={styles.description}>
        Здесь находятся все сохранённые места парковки.
      </Text>

      <FlatList
        data={parkingHistory}
        renderItem={renderParking}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          parkingHistory.length === 0
            ? styles.emptyList
            : styles.list
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons
              name="time-outline"
              size={65}
              color={COLORS.inactive}
            />

            <Text style={styles.emptyTitle}>
              История пока пуста
            </Text>

            <Text style={styles.emptyDescription}>
              Сохрани свою первую парковку, и она появится здесь.
            </Text>
          </View>
        }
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
    marginBottom: 20,
    lineHeight: 21,
  },

  list: {
    paddingBottom: 20,
  },

  card: {
    marginBottom: 14,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconContainer: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  nameContainer: {
    flex: 1,
  },

  parkingName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },

  date: {
    fontSize: 12,
    color: COLORS.secondary,
    marginTop: 5,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
infoText: {
    fontSize: 12,
    color: COLORS.secondary,
    marginLeft: 8,
    flex: 1,
  },

  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },

  emptyContainer: {
    alignItems: 'center',
    paddingHorizontal: 15,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 18,
  },

  emptyDescription: {
    fontSize: 14,
    color: COLORS.secondary,
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 9,
  },
});