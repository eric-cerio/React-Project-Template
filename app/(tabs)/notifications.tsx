import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, CheckCheck, Calendar, Gift, CircleAlert as AlertCircle } from 'lucide-react-native';
import { format } from 'date-fns';

import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useNotificationStore } from '../../stores/notification-store';
import { useThemeStore } from '../../stores/theme-store';
import { Notification } from '../../types';

export default function NotificationsScreen() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotificationStore();
  const { colors } = useThemeStore();

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'booking':
        return <Calendar size={20} color={colors.brand.primary} />;
      case 'promotion':
        return <Gift size={20} color={colors.brand.secondary} />;
      case 'system':
        return <AlertCircle size={20} color={colors.brand.warning} />;
      default:
        return <Bell size={20} color={colors.text.muted} />;
    }
  };

  const getNotificationTypeLabel = (type: Notification['type']) => {
    switch (type) {
      case 'booking':
        return 'Booking Update';
      case 'promotion':
        return 'Special Offer';
      case 'system':
        return 'System Notice';
      default:
        return 'Notification';
    }
  };

  const handleNotificationPress = (notification: Notification) => {
    if (!notification.isRead) {
      markAsRead(notification.id);
    }

    // Navigate to relevant screen if bookingId exists
    if (notification.bookingId) {
      console.log('Navigate to booking:', notification.bookingId);
    }
  };

  const renderNotification = ({ item }: { item: Notification }) => (
    <TouchableOpacity onPress={() => handleNotificationPress(item)}>
      <Card
        variant='outlined'
        padding='md'
        style={{
          marginBottom: 12,
          backgroundColor: item.isRead ? colors.background.card : colors.border.accent,
          borderColor: item.isRead ? colors.border.primary : colors.brand.primary,
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'flex-start',
          }}>
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: item.isRead ? colors.background.tertiary : colors.border.accent,
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 12,
            }}>
            {getNotificationIcon(item.type)}
          </View>

          <View style={{ flex: 1 }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: 4,
              }}>
              <Text
                style={{
                  fontSize: 12,
                  color: colors.brand.primary,
                  fontWeight: '500',
                }}>
                {getNotificationTypeLabel(item.type)}
              </Text>
              {!item.isRead && (
                <View
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: colors.brand.primary,
                  }}
                />
              )}
            </View>

            <Text
              style={{
                fontSize: 14,
                fontWeight: '500',
                color: colors.text.primary,
                marginBottom: 4,
              }}>
              {item.title}
            </Text>

            <Text
              style={{
                fontSize: 14,
                color: colors.text.muted,
                marginBottom: 8,
              }}>
              {item.message}
            </Text>

            <Text
              style={{
                fontSize: 12,
                color: colors.text.muted,
              }}>
              {format(new Date(item.createdAt), 'MMM dd, yyyy • h:mm a')}
            </Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.primary }}>
      <View style={{ flex: 1 }}>
        {/* Header */}
        <View style={{ padding: 20, paddingBottom: 16 }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 4,
            }}>
            <Text
              style={{
                fontSize: 28,
                fontWeight: 'bold',
                color: colors.text.primary,
              }}>
              Notifications
            </Text>
            {unreadCount > 0 && (
              <View
                style={{
                  backgroundColor: colors.brand.primary,
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  borderRadius: 12,
                }}>
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '600',
                    color: colors.text.inverse,
                  }}>
                  {unreadCount}
                </Text>
              </View>
            )}
          </View>
          <Text
            style={{
              fontSize: 16,
              color: colors.text.muted,
            }}>
            Stay updated with your bookings and offers
          </Text>
        </View>

        {/* Actions */}
        {unreadCount > 0 && (
          <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
            <Button
              title='Mark All as Read'
              variant='outline'
              onPress={markAllAsRead}
              leftIcon={<CheckCheck size={16} color={colors.brand.primary} />}
            />
          </View>
        )}

        {/* Notifications List */}
        <View style={{ flex: 1, paddingHorizontal: 20 }}>
          {notifications.length === 0 ? (
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: 40,
              }}>
              <Bell size={48} color={colors.text.muted} />
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: '500',
                  color: colors.text.muted,
                  marginTop: 16,
                  marginBottom: 8,
                }}>
                No notifications
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: colors.text.muted,
                  textAlign: 'center',
                }}>
                You're all caught up! New notifications will appear here.
              </Text>
            </View>
          ) : (
            <FlatList
              data={notifications}
              renderItem={renderNotification}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}
