import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { COLORS } from '../../constans/theme';

const getStatusConfig = (status) => {
  const statuses = {
    pending: {
      title: 'Ожидает',
      background: '#FEF3C7',
      color: '#92400E',
    },
    in_progress: {
      title: 'В процессе',
      background: '#DBEAFE',
      color: COLORS.primary,
    },
    completed: {
      title: 'Завершено',
      background: '#DCFCE7',
      color: COLORS.success,
    },
    cancelled: {
      title: 'Отменено',
      background: '#FEE2E2',
      color: COLORS.danger,
    },
  };

  return statuses[status] || {
    title: 'Неизвестно',
    background: COLORS.background,
    color: COLORS.secondary,
  };
};

export default function StatusBadge({ status }) {
  const config = getStatusConfig(status);

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: config.background },
      ]}
    >
      <Text
        style={[
          styles.text,
          { color: config.color },
        ]}
      >
        {config.title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 100,
  },

  text: {
    fontSize: 12,
    fontWeight: '700',
  },
});