import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  TouchableOpacityProps,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { useThemeStore } from '../../stores/theme-store';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  disabled,
  style,
  ...props
}) => {
  const { isDark, colors } = useThemeStore();

  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 8,
      paddingHorizontal: size === 'sm' ? 12 : size === 'lg' ? 24 : 16,
      paddingVertical: size === 'sm' ? 8 : size === 'lg' ? 16 : 12,
    };

    switch (variant) {
      case 'primary':
        return {
          ...baseStyle,
          backgroundColor: disabled || isLoading 
            ? colors.interactive.disabled
            : colors.brand.primary,
        };
      case 'secondary':
        return {
          ...baseStyle,
          backgroundColor: disabled || isLoading 
            ? colors.background.tertiary
            : colors.brand.secondary,
        };
      case 'outline':
        return {
          ...baseStyle,
          borderWidth: 1,
          borderColor: disabled || isLoading 
            ? colors.border.secondary
            : colors.brand.primary,
          backgroundColor: 'transparent',
        };
      case 'ghost':
        return {
          ...baseStyle,
          backgroundColor: 'transparent',
        };
      default:
        return baseStyle;
    }
  };

  const getTextStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontWeight: '600',
      fontSize: size === 'sm' ? 14 : size === 'lg' ? 18 : 16,
    };

    switch (variant) {
      case 'primary':
      case 'secondary':
        return {
          ...baseStyle,
          color: colors.text.inverse,
        };
      case 'outline':
      case 'ghost':
        return {
          ...baseStyle,
          color: disabled || isLoading 
            ? colors.interactive.disabled
            : colors.brand.primary,
        };
      default:
        return baseStyle;
    }
  };

  return (
    <TouchableOpacity style={[getButtonStyle(), style]} disabled={disabled || isLoading} {...props}>
      {isLoading ? (
        <ActivityIndicator
          size='small'
          color={variant === 'primary' || variant === 'secondary' 
            ? colors.text.inverse
            : colors.brand.primary}
        />
      ) : (
        <>
          {leftIcon}
          <Text
            style={[
              getTextStyle(),
              ...(leftIcon ? [{ marginLeft: 8 }] : []),
              ...(rightIcon ? [{ marginRight: 8 }] : []),
            ]}>
            {title}
          </Text>
          {rightIcon}
        </>
      )}
    </TouchableOpacity>
  );
};
