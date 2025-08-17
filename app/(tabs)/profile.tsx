import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  CreditCard as Edit3,
  Settings,
  CircleHelp as HelpCircle,
  LogOut,
  Star,
  Calendar,
  Phone,
  Mail,
  Camera,
} from 'lucide-react-native';

import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../stores/auth-store';
import { useBookingStore } from '../../stores/booking-store';
import { useThemeStore } from '../../stores/theme-store';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const { bookings } = useBookingStore();
  const { isDark, colors } = useThemeStore();

  const completedBookings = bookings.filter((b) => b.status === 'completed').length;
  const totalSpent = bookings
    .filter((b) => b.status === 'completed')
    .reduce((sum, b) => sum + b.totalPrice, 0);

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: () => {
          logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  const handleEditProfile = () => {
    console.log('Edit profile pressed');
  };

  const menuItems = [
    {
      icon: <Edit3 size={20} color={colors.text.muted} />,
      title: 'Edit Profile',
      subtitle: 'Update your personal information',
      onPress: handleEditProfile,
    },
    {
      icon: <Settings size={20} color={colors.text.muted} />,
      title: 'Settings',
      subtitle: 'App preferences and notifications',
      onPress: () => router.push('/settings/settings'),
    },
    {
      icon: <HelpCircle size={20} color={colors.text.muted} />,
      title: 'Help & Support',
      subtitle: 'Get help or contact support',
      onPress: () => console.log('Help pressed'),
    },
  ];

  if (!user) {
    return null;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.primary }}>
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={{ padding: 20, paddingBottom: 16 }}>
          <Text
            style={{
              fontSize: 28,
              fontWeight: 'bold',
              color: colors.text.primary,
              marginBottom: 4,
            }}>
            Profile
          </Text>
          <Text
            style={{
              fontSize: 16,
              color: colors.text.muted,
            }}>
            Manage your account and preferences
          </Text>
        </View>

        {/* Profile Card */}
        <View style={{ paddingHorizontal: 20, marginBottom: 24 }}>
          <Card padding='lg'>
            <View style={{ alignItems: 'center', marginBottom: 20 }}>
              <View style={{ position: 'relative', marginBottom: 16 }}>
                <Image
                  source={{ uri: user.avatar || 'https://via.placeholder.com/100' }}
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: 50,
                    borderWidth: 3,
                    borderColor: colors.brand.primary,
                  }}
                />
                <TouchableOpacity
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    backgroundColor: colors.brand.primary,
                    borderRadius: 20,
                    padding: 8,
                  }}>
                  <Camera size={16} color={colors.text.inverse} />
                </TouchableOpacity>
              </View>

              <Text
                style={{
                  fontSize: 20,
                  fontWeight: 'bold',
                  color: colors.text.primary,
                  marginTop: 12,
                  marginBottom: 4,
                }}>
                {user.firstName} {user.lastName}
              </Text>

              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                <Star size={16} color={colors.brand.warning} fill={colors.brand.warning} />
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '500',
                    color: colors.text.primary,
                    marginLeft: 4,
                  }}>
                  4.8
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: colors.text.muted,
                    marginLeft: 8,
                  }}>
                  (24 reviews)
                </Text>
              </View>

              <View style={{ flexDirection: 'row', gap: 16 }}>
                <View style={{ alignItems: 'center' }}>
                  <Mail size={16} color={colors.text.muted} />
                  <Text
                    style={{
                      fontSize: 14,
                      color: colors.text.secondary,
                      marginLeft: 8,
                    }}>
                    {user.email}
                  </Text>
                </View>

                <View style={{ alignItems: 'center' }}>
                  <Phone size={16} color={colors.text.muted} />
                  <Text
                    style={{
                      fontSize: 14,
                      color: colors.text.secondary,
                      marginLeft: 8,
                    }}>
                    {user.phoneNumber}
                  </Text>
                </View>
              </View>
            </View>
          </Card>
        </View>

        {/* Statistics */}
        <View style={{ paddingHorizontal: 20, marginBottom: 24 }}>
          <Card padding='lg'>
            <Text
              style={{
                fontSize: 18,
                fontWeight: '600',
                color: colors.text.primary,
                marginBottom: 12,
              }}>
              Statistics
            </Text>

            <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
              <View style={{ alignItems: 'center' }}>
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: 'bold',
                    color: colors.brand.primary,
                    marginBottom: 4,
                  }}>
                  {completedBookings}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: colors.text.muted,
                    fontWeight: '500',
                    textAlign: 'center',
                  }}>
                  Completed Bookings
                </Text>
              </View>

              <View style={{ alignItems: 'center' }}>
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: 'bold',
                    color: colors.brand.secondary,
                    marginBottom: 4,
                  }}>
                  {bookings.length}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: colors.text.muted,
                    fontWeight: '500',
                    textAlign: 'center',
                  }}>
                  Total Bookings
                </Text>
              </View>

              <View style={{ alignItems: 'center' }}>
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: 'bold',
                    color: colors.brand.accent,
                    marginBottom: 4,
                  }}>
                  ${totalSpent}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: colors.text.muted,
                    fontWeight: '500',
                    textAlign: 'center',
                  }}>
                  Total Spent
                </Text>
              </View>
            </View>
          </Card>
        </View>

        {/* Menu Items */}
        <View style={{ paddingHorizontal: 20, marginBottom: 24 }}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: '600',
              color: colors.text.primary,
              marginBottom: 12,
            }}>
            Account
          </Text>

          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={item.onPress}
              style={{
                marginBottom: 8,
              }}>
              <Card padding='md'>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                  <View
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 20,
                      backgroundColor: colors.background.tertiary,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 12,
                    }}>
                    {item.icon}
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        fontSize: 16,
                        fontWeight: '500',
                        color: colors.text.primary,
                        marginBottom: 2,
                      }}>
                      {item.title}
                    </Text>
                    <Text
                      style={{
                        fontSize: 12,
                        color: colors.text.muted,
                      }}>
                      {item.subtitle}
                    </Text>
                  </View>
                </View>
              </Card>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
          <Button
            title='Sign Out'
            variant='outline'
            onPress={handleLogout}
            leftIcon={<LogOut size={18} color={colors.brand.error} />}
            style={{
              borderColor: colors.brand.error,
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
