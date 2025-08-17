import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { MapPin, Calendar, DollarSign } from 'lucide-react-native';
import { Equipment } from '../types';
import { Card } from './ui/Card';
import { useThemeStore } from '../stores/theme-store';

interface EquipmentCardProps {
  equipment: Equipment;
  onPress: (equipment: Equipment) => void;
}

export const EquipmentCard: React.FC<EquipmentCardProps> = ({ equipment, onPress }) => {
  const { isDark, colors } = useThemeStore();

  return (
    <TouchableOpacity onPress={() => onPress(equipment)}>
      <Card
        variant='elevated'
        padding='none'
        style={{ marginBottom: 16, backgroundColor: colors.background.card }}>
        <Image
          source={{ uri: equipment.image }}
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
              numberOfLines={1}>
              {equipment.name}
            </Text>

            <View
              style={{
                backgroundColor: equipment.isAvailable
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
                  color: equipment.isAvailable ? colors.brand.success : colors.brand.error,
                }}>
                {equipment.isAvailable ? 'Available' : 'Rented'}
              </Text>
            </View>
          </View>

          <Text
            style={{
              fontSize: 12,
              color: colors.interactive.primary,
              fontWeight: '500',
              marginBottom: 4,
            }}>
            {equipment.category}
          </Text>

          <Text
            style={{
              fontSize: 14,
              color: colors.text.muted,
              marginBottom: 12,
            }}
            numberOfLines={2}>
            {equipment.description}
          </Text>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 8,
            }}>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 12,
                  color: colors.text.muted,
                  marginBottom: 2,
                }}>
                Daily Rate
              </Text>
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
                  {equipment.dailyRate}
                </Text>
              </View>
            </View>

            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 12,
                  color: colors.text.muted,
                  marginBottom: 2,
                }}>
                Weekly Rate
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <DollarSign size={14} color={colors.brand.success} />
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '500',
                    color: colors.brand.success,
                  }}>
                  {equipment.weeklyRate}
                </Text>
              </View>
            </View>
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingTop: 8,
              borderTopWidth: 1,
              borderTopColor: colors.border.primary,
            }}>
            <MapPin size={12} color={colors.text.muted} />
            <Text
              style={{
                fontSize: 12,
                color: colors.text.muted,
                marginLeft: 4,
              }}>
              {equipment.location}
            </Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};
