import React from 'react';
import { View, ActivityIndicator, Text, ViewStyle } from 'react-native';

interface LoadingSpinnerProps {
  size?: 'small' | 'large';
  color?: string;
  message?: string;
  style?: ViewStyle;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'large',
  color = '#2563eb',
  message,
  style,
}) => {
  return (
    <View
      style={[
        {
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 20,
        },
        style,
      ]}>
      <ActivityIndicator size={size} color={color} />
      {message && (
        <Text
          style={{
            marginTop: 12,
            fontSize: 16,
            color: '#6b7280',
            textAlign: 'center',
          }}>
          {message}
        </Text>
      )}
    </View>
  );
};
