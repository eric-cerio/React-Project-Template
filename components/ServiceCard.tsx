import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Star, Clock, DollarSign } from 'lucide-react-native';
import { Service } from '../types';
import { Card } from './ui/Card';
import { useThemeStore } from '../stores/theme-store';

interface ServiceCardProps {
  service: Service;
  onPress: (service: Service) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onPress }) => {
  const { isDark, colors } = useThemeStore();

  return (
    <TouchableOpacity onPress={() => onPress(service)}>
      <Card
        variant='elevated'
        padding='none'
        style={{ marginBottom: 16, backgroundColor: colors.background.card }}>
        <Image
          source={{ uri: service.image }}
          style={{
            width: '100%',
            height: 120,
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
          }}
          resizeMode='cover'
        />

        <View style={{ padding: 16 }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: 8,
            }}>
            <Text
              style={{
                fontSize: 16,
                fontWeight: '600',
                color: colors.text.primary,
                flex: 1,
              }}
              numberOfLines={2}>
              {service.name}
            </Text>

            <View
              style={{
                backgroundColor: service.isAvailable
                  ? colors.status.available.background
                  : colors.status.busy.background,
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 8,
                marginLeft: 8,
              }}>
              <Text
                style={{
                  fontSize: 10,
                  fontWeight: '600',
                  color: service.isAvailable ? colors.brand.success : colors.brand.error,
                }}>
                {service.isAvailable ? 'Available' : 'Busy'}
              </Text>
            </View>
          </View>

          <Text
            style={{
              fontSize: 14,
              color: colors.text.muted,
              marginBottom: 12,
            }}
            numberOfLines={2}>
            {service.description}
          </Text>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <Star size={14} color={colors.brand.warning} fill={colors.brand.warning} />
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: '500',
                  color: colors.text.primary,
                  marginLeft: 4,
                }}>
                {service.rating}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: colors.text.muted,
                  marginLeft: 4,
                }}>
                ({service.totalReviews})
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <DollarSign size={14} color={colors.brand.success} />
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: colors.brand.success,
                }}>
                {service.basePrice}
              </Text>
              <Clock size={12} color={colors.text.muted} style={{ marginLeft: 8 }} />
              <Text
                style={{
                  fontSize: 12,
                  color: colors.text.muted,
                  marginLeft: 4,
                }}>
                {service.duration}h
              </Text>
            </View>
          </View>

          <View
            style={{
              marginTop: 8,
              paddingTop: 8,
              borderTopWidth: 1,
              borderTopColor: colors.border.primary,
            }}>
            <Text
              style={{
                fontSize: 12,
                color: colors.text.muted,
              }}>
              Provider: {service.provider.name}
            </Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};
