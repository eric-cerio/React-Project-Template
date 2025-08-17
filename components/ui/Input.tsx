import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  TextInputProps,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';
import { useThemeStore } from '../../stores/theme-store';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  type?: 'text' | 'password' | 'email' | 'phone';
  containerStyle?: ViewStyle;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  type = 'text',
  containerStyle,
  style,
  ...props
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const { isDark, colors } = useThemeStore();

  const inputStyle: TextStyle = {
    flex: 1,
    height: 48,
    paddingHorizontal: 12,
    paddingLeft: leftIcon ? 40 : 12,
    paddingRight: rightIcon || type === 'password' ? 40 : 12,
    borderWidth: 1,
    borderColor: error ? colors.brand.error : colors.border.primary,
    borderRadius: 8,
    backgroundColor: colors.background.secondary,
    fontSize: 16,
    color: colors.text.primary,
  };

  const getKeyboardType = () => {
    switch (type) {
      case 'email':
        return 'email-address';
      case 'phone':
        return 'phone-pad';
      default:
        return 'default';
    }
  };

  return (
    <View style={[{ marginBottom: 16 }, containerStyle]}>
      {label && (
        <Text
          style={{
            fontSize: 14,
            fontWeight: '500',
            color: colors.text.secondary,
            marginBottom: 8,
          }}>
          {label}
        </Text>
      )}

      <View style={{ position: 'relative' }}>
        {leftIcon && (
          <View
            style={{
              position: 'absolute',
              left: 12,
              top: 12,
              zIndex: 1,
            }}>
            {leftIcon}
          </View>
        )}

        <TextInput
          style={[inputStyle, style]}
          secureTextEntry={type === 'password' && !isPasswordVisible}
          keyboardType={getKeyboardType()}
          autoCapitalize={type === 'email' ? 'none' : 'sentences'}
          placeholderTextColor={colors.text.muted}
          {...props}
        />

        {type === 'password' && (
          <TouchableOpacity
            style={{
              position: 'absolute',
              right: 12,
              top: 12,
            }}
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
            {isPasswordVisible ? (
              <EyeOff size={20} color={colors.text.muted} />
            ) : (
              <Eye size={20} color={colors.text.muted} />
            )}
          </TouchableOpacity>
        )}

        {rightIcon && type !== 'password' && (
          <View
            style={{
              position: 'absolute',
              right: 12,
              top: 12,
            }}>
            {rightIcon}
          </View>
        )}
      </View>

      {error && (
        <Text
          style={{
            fontSize: 12,
            color: colors.brand.error,
            marginTop: 4,
          }}>
          {error}
        </Text>
      )}
    </View>
  );
};
