import React from 'react';
import { TouchableOpacity, View, ViewStyle } from 'react-native';
import { useThemeStore } from '../../stores/theme-store';

interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
  style?: ViewStyle;
}

export const Switch: React.FC<SwitchProps> = ({
  value,
  onValueChange,
  disabled = false,
  style,
}) => {
  const { colors } = useThemeStore();

  const handlePress = () => {
    if (!disabled) {
      onValueChange(!value);
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled}
      style={[
        {
          width: 51,
          height: 31,
          borderRadius: 16,
          padding: 2,
          backgroundColor: value ? colors.brand.primary : colors.border.secondary,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}>
      <View
        style={{
          width: 27,
          height: 27,
          borderRadius: 14,
          backgroundColor: colors.text.inverse,
          transform: [{ translateX: value ? 20 : 0 }],
          shadowColor: colors.shadow.medium,
          shadowOffset: {
            width: 0,
            height: 1,
          },
          shadowOpacity: 1,
          shadowRadius: 1.41,
          elevation: 2,
        }}
      />
    </TouchableOpacity>
  );
};
