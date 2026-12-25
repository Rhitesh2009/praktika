import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
} from 'react-native';

import { ParkingContext } from '../store/ParkingContext';

export default function SettingsScreen() {
  const {
    savedParking,
    notificationsEnabled,
    setNotificationsEnabled,
    mapType,
    setMapType,
  } = useContext(ParkingContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Настройки</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Уведомления</Text>

        <View style={styles.row}>
          <Text style={styles.text}>Уведомления приложения</Text>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Тип карты</Text>

        <TouchableOpacity
          style={styles.row}
          onPress={() => setMapType('standard')}
        >
          <Text style={styles.text}>Обычная</Text>
          <Text style={styles.check}>
            {mapType === 'standard' ? '✓' : ''}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.row}
          onPress={() => setMapType('satellite')}
        >
          <Text style={styles.text}>Спутник</Text>
          <Text style={styles.check}>
            {mapType === 'satellite' ? '✓' : ''}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Моя парковка</Text>
        <Text style={styles.text}>
          {savedParking
            ? savedParking.name
            : 'Сохранённой парковки пока нет'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 30,
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  text: {
    fontSize: 16,
    color: '#334155',
  },
  check: {
    fontSize: 20,
    color: '#2563EB',
    fontWeight: 'bold',
  },
});