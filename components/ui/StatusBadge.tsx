import React from 'react';
import { View, Text, ViewStyle, TextStyle } from 'react-native';
import { BookingStatus } from '../../types';
import { useThemeStore } from '../../stores/theme-store';
import { getStatusStyle, ThemeColors } from '../../lib/theme';

interface StatusBadgeProps {
  status: BookingStatus;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const { isDark } = useThemeStore();

  const getStatusConfig = () => {
    const statusStyle = getStatusStyle(isDark, status as keyof ThemeColors['status']);

    switch (status) {
      case 'booked':
        return {
          backgroundColor: statusStyle.backgroundColor,
          textColor: statusStyle.color,
          label: 'Booked',
        };
      case 'in-progress':
        return {
          backgroundColor: statusStyle.backgroundColor,
          textColor: statusStyle.color,
          label: 'In Progress',
        };
      case 'completed':
        return {
          backgroundColor: statusStyle.backgroundColor,
          textColor: statusStyle.color,
          label: 'Completed',
        };
      case 'cancelled':
        return {
          backgroundColor: statusStyle.backgroundColor,
          textColor: statusStyle.color,
          label: 'Cancelled',
        };
      default:
        return {
          backgroundColor: statusStyle.backgroundColor,
          textColor: statusStyle.color,
          label: 'Unknown',
        };
    }
  };

  const config = getStatusConfig();

  const containerStyle: ViewStyle = {
    backgroundColor: config.backgroundColor,
    paddingHorizontal: size === 'sm' ? 8 : 12,
    paddingVertical: size === 'sm' ? 4 : 6,
    borderRadius: size === 'sm' ? 12 : 16,
    alignSelf: 'flex-start',
  };

  const textStyle: TextStyle = {
    color: config.textColor,
    fontSize: size === 'sm' ? 12 : 14,
    fontWeight: '600',
  };

  return (
    <View style={containerStyle}>
      <Text style={textStyle}>{config.label}</Text>
    </View>
  );
};
