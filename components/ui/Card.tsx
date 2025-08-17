import React from 'react';
import { View, ViewProps, ViewStyle } from 'react-native';
import { useThemeStore } from '../../stores/theme-store';
import { getCardStyle } from '../../lib/theme';

interface CardProps extends ViewProps {
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'md',
  style,
  ...props
}) => {
  const { isDark } = useThemeStore();

  const getPaddingValue = () => {
    switch (padding) {
      case 'none':
        return 0;
      case 'sm':
        return 12;
      case 'md':
        return 16;
      case 'lg':
        return 24;
      default:
        return 16;
    }
  };

  const cardStyle = getCardStyle(isDark, variant);
  const paddingValue = getPaddingValue();

  const finalStyle: ViewStyle = {
    ...cardStyle,
    padding: paddingValue,
    borderRadius: 12,
  };

  return (
    <View style={[finalStyle, style]} {...props}>
      {children}
    </View>
  );
};
