import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { COLORS } from '../../constans/theme';

export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon = null,
  style,
}) {
  const variants = {
    primary: {
      backgroundColor: COLORS.primary,
      borderColor: COLORS.primary,
      textColor: COLORS.white,
    },
    secondary: {
      backgroundColor: COLORS.background,
      borderColor: COLORS.background,
      textColor: COLORS.text,
    },
    outline: {
      backgroundColor: 'transparent',
      borderColor: COLORS.primary,
      textColor: COLORS.primary,
    },
    danger: {
      backgroundColor: COLORS.danger,
      borderColor: COLORS.danger,
      textColor: COLORS.white,
    },
  };

  const sizes = {
    sm: {
      paddingVertical: 8,
      paddingHorizontal: 14,
      fontSize: 13,
    },
    md: {
      paddingVertical: 13,
      paddingHorizontal: 20,
      fontSize: 15,
    },
    lg: {
      paddingVertical: 17,
      paddingHorizontal: 24,
      fontSize: 17,
    },
  };

  const currentVariant = variants[variant] || variants.primary;
  const currentSize = sizes[size] || sizes.md;

  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      disabled={isDisabled}
      style={[
        styles.button,
        {
          backgroundColor: currentVariant.backgroundColor,
          borderColor: currentVariant.borderColor,
          paddingVertical: currentSize.paddingVertical,
          paddingHorizontal: currentSize.paddingHorizontal,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={currentVariant.textColor}
          size="small"
        />
      ) : (
        <>
          {leftIcon}

          <Text
            style={[
              styles.text,
              {
                color: currentVariant.textColor,
                fontSize: currentSize.fontSize,
              },
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 44,
    borderWidth: 1,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  text: {
    fontWeight: '600',
    textAlign: 'center',
  },
});