import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { COLORS, SIZES } from '../constans/theme';

import AppCard from '../components/ui/AppCard';
import AppButton from '../components/ui/AppButton';
import StatusBadge from '../components/ui/StatusBadge';

export default function ParkingDetailsScreen({ route, navigation }) {
  const { parking } = route.params;

  const latitude = Number(
    parking.coordinates?.latitude ?? parking.latitude ?? 0
  );

  const longitude = Number(
    parking.coordinates?.longitude ?? parking.longitude ?? 0
  );

  const name = parking.title || parking.name || 'Без названия';
  const note = parking.description || parking.note || 'Нет заметки';

  const date = parking.createdAt
    ? new Date(parking.createdAt).toLocaleString('ru-RU')
    : parking.date || 'Дата неизвестна';

  const address = parking.address?.fullAddress ||
    [
      parking.address?.country,
      parking.address?.city,
      parking.address?.street,
      parking.address?.building,
    ].filter(Boolean).join(', ') || 'Адрес не указан';

  const client = parking.client || {};
  const photos = parking.photos || [];
  const statusHistory = parking.statusHistory || [];

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons
            name="arrow-back"
            size={26}
            color={COLORS.text}
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Подробности</Text>

        <View style={{ width: 26 }} />
      </View>

      <View style={styles.iconContainer}>
        <Ionicons
          name="car-sport"
          size={50}
          color={COLORS.primary}
        />
      </View>

      <Text style={styles.title}>{name}</Text>

      <Text style={styles.subtitle}>
        Информация о сохранённой парковке
      </Text>

      <AppCard style={styles.card}>
        <View style={styles.sectionTitle}>
          <Text style={styles.sectionHeading}>Основная информация</Text>
          <StatusBadge status={parking.status || 'pending'} />
        </View>

        <View style={styles.infoRow}>
          <Ionicons
            name="document-text-outline"
            size={23}
            color={COLORS.primary}
          />

          <View style={styles.infoContent}>
            <Text style={styles.label}>Заметка</Text>
            <Text style={styles.value}>{note}</Text>
          </View>
        </View>

        <View style={styles.separator} />

        <View style={styles.infoRow}>
          <Ionicons
            name="location-outline"
            size={23}
            color={COLORS.primary}
          />

          <View style={styles.infoContent}>
            <Text style={styles.label}>Адрес</Text>
            <Text style={styles.value}>{address}</Text>
          </View>
        </View>

        <View style={styles.separator} />

        <View style={styles.infoRow}>
          <Ionicons
            name="navigate-outline"
            size={23}
            color={COLORS.primary}
          />

          <View style={styles.infoContent}>
            <Text style={styles.label}>Координаты</Text>
            <Text style={styles.value}>
              {latitude.toFixed(6)}, {longitude.toFixed(6)}
            </Text>
          </View>
        </View>

        <View style={styles.separator} />

        <View style={styles.infoRow}>
          <Ionicons
            name="calendar-outline"
            size={23}
            color={COLORS.primary}
          />

          <View style={styles.infoContent}>
            <Text style={styles.label}>Дата создания</Text>
            <Text style={styles.value}>{date}</Text>
          </View>
        </View>

        <View style={styles.separator} />

<View style={styles.infoRow}>
          <Ionicons
            name="flag-outline"
            size={23}
            color={COLORS.primary}
          />

          <View style={styles.infoContent}>
            <Text style={styles.label}>Приоритет</Text>
            <Text style={styles.value}>
              {parking.priority === 'high'
                ? 'Высокий'
                : parking.priority === 'low'
                  ? 'Низкий'
                  : 'Средний'}
            </Text>
          </View>
        </View>
      </AppCard>

      <AppCard style={styles.card}>
        <Text style={styles.sectionHeading}>Контактная информация</Text>

        <View style={styles.infoRow}>
          <Ionicons
            name="person-outline"
            size={23}
            color={COLORS.primary}
          />

          <View style={styles.infoContent}>
            <Text style={styles.label}>Имя</Text>
            <Text style={styles.value}>
              {client.name || 'Не указано'}
            </Text>
          </View>
        </View>

        <View style={styles.separator} />

        <View style={styles.infoRow}>
          <Ionicons
            name="call-outline"
            size={23}
            color={COLORS.primary}
          />

          <View style={styles.infoContent}>
            <Text style={styles.label}>Телефон</Text>
            <Text style={styles.value}>
              {client.phone || 'Не указан'}
            </Text>
          </View>
        </View>

        <View style={styles.separator} />

        <View style={styles.infoRow}>
          <Ionicons
            name="mail-outline"
            size={23}
            color={COLORS.primary}
          />

          <View style={styles.infoContent}>
            <Text style={styles.label}>Электронная почта</Text>
            <Text style={styles.value}>
              {client.email || 'Не указана'}
            </Text>
          </View>
        </View>
      </AppCard>

      {photos.length > 0 && (
        <AppCard style={styles.card}>
          <Text style={styles.sectionHeading}>Фотографии</Text>

          {photos.map((photo) => (
            <View key={photo.id} style={styles.photoContainer}>
              <Image
                source={{ uri: photo.uri }}
                style={styles.photo}
                resizeMode="cover"
              />

              <Text style={styles.photoDescription}>
                {photo.description || 'Фотография парковки'}
              </Text>
            </View>
          ))}
        </AppCard>
      )}

      {statusHistory.length > 0 && (
        <AppCard style={styles.card}>
          <Text style={styles.sectionHeading}>История статусов</Text>

          {statusHistory.map((entry, index) => (
            <View key={`${entry.date}-${index}`} style={styles.historyItem}>
              <View style={styles.historyIcon}>
                <Ionicons
                  name="time-outline"
                  size={20}
                  color={COLORS.primary}
                />
              </View>

              <View style={styles.historyContent}>
                <StatusBadge status={entry.status} />

                <Text style={styles.historyDate}>
                  {entry.date
                    ? new Date(entry.date).toLocaleString('ru-RU')
                    : 'Дата неизвестна'}
                </Text>

                {entry.comment ? (
                  <Text style={styles.historyComment}>
                    {entry.comment}
                  </Text>
                ) : null}
              </View>
            </View>
          ))}
        </AppCard>
      )}

      <AppButton
        title="Построить маршрут"
        onPress={() =>
          navigation.navigate('Route', {
            latitude,
            longitude,
            name,
          })
        }
        leftIcon={
          <Ionicons
            name="navigate-outline"
            size={22}
            color={COLORS.white}
          />
        }
        size="lg"
style={styles.button}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SIZES.padding,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 30,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  iconContainer: {
    width: 95,
    height: 95,
    borderRadius: 28,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginTop: 20,
  },

  subtitle: {
    fontSize: 14,
    color: COLORS.secondary,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 25,
  },

  card: {
    padding: 20,
    marginBottom: 15,
  },

  sectionTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  sectionHeading: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 18,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  infoContent: {
    flex: 1,
    marginLeft: 14,
  },

  label: {
    fontSize: 13,
    color: COLORS.secondary,
    marginBottom: 5,
  },

  value: {
    fontSize: 15,
    color: COLORS.text,
  },

  separator: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 17,
  },

  photoContainer: {
    marginBottom: 15,
  },

  photo: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
  },

  photoDescription: {
    fontSize: 13,
    color: COLORS.secondary,
    marginTop: 7,
  },

  historyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 17,
  },

  historyIcon: {
    width: 35,
    height: 35,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  historyContent: {
    flex: 1,
    gap: 6,
  },

  historyDate: {
    fontSize: 12,
    color: COLORS.secondary,
  },

  historyComment: {
    fontSize: 13,
    color: COLORS.text,
  },

  button: {
    marginTop: 10,
    marginBottom: 30,
  },
});