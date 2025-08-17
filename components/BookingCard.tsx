import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Calendar, Clock, Star, MapPin } from 'lucide-react-native';
import { format } from 'date-fns';
import { Booking } from '../types';
import { Card } from './ui/Card';
import { StatusBadge } from './ui/StatusBadge';
import { useThemeStore } from '../stores/theme-store';

interface BookingCardProps {
  booking: Booking;
  onPress?: (booking: Booking) => void;
}

export const BookingCard: React.FC<BookingCardProps> = ({ booking, onPress }) => {
  const { isDark, colors } = useThemeStore();

  const handlePress = () => {
    if (onPress) {
      onPress(booking);
    }
  };

  return (
    <TouchableOpacity onPress={handlePress} disabled={!onPress}>
      <Card variant='elevated' style={{ marginBottom: 12, backgroundColor: colors.background.primary }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: 12,
          }}>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: 16,
                fontWeight: '600',
                color: colors.text.primary,
                marginBottom: 4,
              }}>
              {booking.serviceName}
            </Text>
            <Text
              style={{
                fontSize: 12,
                color: colors.interactive.primary,
                fontWeight: '500',
              }}>
              {booking.type === 'service' ? 'Service' : 'Equipment Rental'}
            </Text>
          </View>
          <StatusBadge status={booking.status} />
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 8,
          }}>
          <Calendar size={14} color={colors.text.muted} />
          <Text
            style={{
              fontSize: 14,
              color: colors.text.secondary,
              marginLeft: 6,
            }}>
            {format(new Date(booking.scheduledDate), 'MMM dd, yyyy')}
            {booking.scheduledTime && ` at ${booking.scheduledTime}`}
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 8,
          }}>
          <Clock size={14} color={colors.text.muted} />
          <Text
            style={{
              fontSize: 14,
              color: colors.text.secondary,
              marginLeft: 6,
            }}>
            Duration: {booking.duration} {booking.type === 'service' ? 'hours' : 'days'}
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 12,
            borderTopWidth: 1,
            borderTopColor: colors.border.primary,
          }}>
          <View>
            <Text
              style={{
                fontSize: 12,
                color: colors.text.muted,
                marginBottom: 2,
              }}>
              Provider
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: '500',
                  color: colors.text.primary,
                }}>
                {booking.provider.name}
              </Text>
              <Star
                size={12}
                color={colors.brand.warning}
                fill={colors.brand.warning}
                style={{ marginLeft: 6 }}
              />
              <Text
                style={{
                  fontSize: 12,
                  color: colors.text.muted,
                  marginLeft: 2,
                }}>
                {booking.provider.rating}
              </Text>
            </View>
          </View>

          <View style={{ alignItems: 'flex-end' }}>
            <Text
              style={{
                fontSize: 12,
                color: colors.text.muted,
                marginBottom: 2,
              }}>
              Total
            </Text>
            <Text
              style={{
                fontSize: 18,
                fontWeight: '600',
                color: colors.brand.success,
              }}>
              ${booking.totalPrice}
            </Text>
          </View>
        </View>

        {booking.notes && (
          <View
            style={{
              marginTop: 12,
              paddingTop: 12,
              borderTopWidth: 1,
              borderTopColor: colors.border.primary,
            }}>
            <Text
              style={{
                fontSize: 12,
                color: colors.text.muted,
                marginBottom: 4,
              }}>
              Notes
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: colors.text.secondary,
              }}>
              {booking.notes}
            </Text>
          </View>
        )}
      </Card>
    </TouchableOpacity>
  );
};
