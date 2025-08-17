import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Filter, Calendar } from 'lucide-react-native';

import { BookingCard } from '../../components/BookingCard';
import { Card } from '../../components/ui/Card';
import { useBookingStore } from '../../stores/booking-store';
import { useThemeStore } from '../../stores/theme-store';
import { BookingStatus, Booking } from '../../types';

const statusFilters: { label: string; value: BookingStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Booked', value: 'booked' },
  { label: 'In Progress', value: 'in-progress' },
  { label: 'Completed', value: 'completed' },
  { label: 'Cancelled', value: 'cancelled' },
];

export default function HistoryScreen() {
  const { bookings, getBookingsByStatus } = useBookingStore();
  const { isDark, colors } = useThemeStore();
  const [selectedFilter, setSelectedFilter] = useState<BookingStatus | 'all'>('all');

  const filteredBookings =
    selectedFilter === 'all' ? bookings : getBookingsByStatus(selectedFilter);

  const handleBookingPress = (booking: Booking) => {
    // Navigate to booking details screen
    console.log('Booking pressed:', booking.id);
  };

  const getStatusCount = (status: BookingStatus | 'all') => {
    if (status === 'all') return bookings.length;
    return getBookingsByStatus(status).length;
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.primary }}>
      <View style={{ flex: 1 }}>
        {/* Header */}
        <View style={{ padding: 20, paddingBottom: 16 }}>
          <Text
            style={{
              fontSize: 28,
              fontWeight: 'bold',
              color: colors.text.primary,
              marginBottom: 4,
            }}>
            Booking History
          </Text>
          <Text
            style={{
              fontSize: 16,
              color: colors.text.muted,
            }}>
            Track all your service bookings and rentals
          </Text>
        </View>

        {/* Statistics Cards */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <Card padding='md' style={{ minWidth: 120 }}>
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: 'bold',
                    color: colors.brand.primary,
                    marginBottom: 4,
                  }}>
                  {bookings.length}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: colors.text.muted,
                    fontWeight: '500',
                  }}>
                  Total Bookings
                </Text>
              </Card>

              <Card padding='md' style={{ minWidth: 120 }}>
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: 'bold',
                    color: colors.brand.success,
                    marginBottom: 4,
                  }}>
                  {getStatusCount('completed')}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: colors.text.muted,
                    fontWeight: '500',
                  }}>
                  Completed
                </Text>
              </Card>

              <Card padding='md' style={{ minWidth: 120 }}>
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: 'bold',
                    color: colors.brand.warning,
                    marginBottom: 4,
                  }}>
                  {getStatusCount('in-progress')}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: colors.text.muted,
                    fontWeight: '500',
                  }}>
                  In Progress
                </Text>
              </Card>
            </View>
          </ScrollView>
        </View>

        {/* Filter Tabs */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {statusFilters.map((filter) => (
                <TouchableOpacity
                  key={filter.value}
                  onPress={() => setSelectedFilter(filter.value)}
                  style={{
                    paddingHorizontal: 16,
                    paddingVertical: 8,
                    borderRadius: 20,
                    backgroundColor:
                      selectedFilter === filter.value
                        ? colors.brand.primary
                        : colors.background.tertiary,
                  }}>
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: '500',
                      color:
                        selectedFilter === filter.value ? colors.text.inverse : colors.text.muted,
                    }}>
                    {filter.label} ({getStatusCount(filter.value)})
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Bookings List */}
        <View style={{ flex: 1, paddingHorizontal: 20 }}>
          {filteredBookings.length === 0 ? (
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: 40,
              }}>
              <Calendar size={48} color={colors.text.muted} />
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: '500',
                  color: colors.text.muted,
                  marginTop: 16,
                  marginBottom: 8,
                }}>
                No bookings found
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: colors.text.muted,
                  textAlign: 'center',
                }}>
                {selectedFilter === 'all'
                  ? "You haven't made any bookings yet"
                  : `No ${selectedFilter} bookings found`}
              </Text>
            </View>
          ) : (
            <FlatList
              data={filteredBookings}
              renderItem={({ item }) => (
                <BookingCard booking={item} onPress={() => handleBookingPress(item)} />
              )}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}
