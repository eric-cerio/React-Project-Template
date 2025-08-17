import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Search, Filter, Wrench, Truck } from 'lucide-react-native';

import { ServiceCard } from '../../components/ServiceCard';
import { EquipmentCard } from '../../components/EquipmentCard';
import { Card } from '../../components/ui/Card';
import { useAuthStore } from '../../stores/auth-store';
import { useThemeStore } from '../../stores/theme-store';
import { services, equipment, serviceCategories } from '../../lib/mock-data';
import { Service, Equipment, ServiceCategory } from '../../types';

export default function HomeScreen() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const { isDark, colors } = useThemeStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'services' | 'equipment'>('services');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Redirect to auth if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/(auth)/login');
    }
  }, [isAuthenticated]);

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || service.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredEquipment = equipment.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const handleServicePress = (service: Service) => {
    // Navigate to service details screen
    console.log('Service pressed:', service.name);
  };

  const handleEquipmentPress = (equipment: Equipment) => {
    // Navigate to equipment details screen
    console.log('Equipment pressed:', equipment.name);
  };

  const renderCategoryCard = ({ item }: { item: ServiceCategory }) => (
    <TouchableOpacity
      onPress={() => setSelectedCategory(selectedCategory === item.id ? null : item.id)}
      style={{
        marginRight: 12,
        width: 100,
      }}>
      <Card
        variant={selectedCategory === item.id ? 'elevated' : 'outlined'}
        padding='sm'
        style={{
          backgroundColor:
            selectedCategory === item.id ? item.color + '20' : colors.background.card,
          borderColor: selectedCategory === item.id ? item.color : colors.border.primary,
        }}>
        <View style={{ alignItems: 'center' }}>
          <Text style={{ fontSize: 24, marginBottom: 8 }}>{item.icon}</Text>
          <Text
            style={{
              fontSize: 12,
              fontWeight: '600',
              color: selectedCategory === item.id ? item.color : colors.text.secondary,
              textAlign: 'center',
            }}>
            {item.name}
          </Text>
        </View>
      </Card>
    </TouchableOpacity>
  );

  if (!isAuthenticated) {
    return null; // Will redirect to auth
  }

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
            Hello, {user?.firstName}! 👋
          </Text>
          <Text
            style={{
              fontSize: 16,
              color: colors.text.muted,
            }}>
            What service do you need today?
          </Text>
        </View>

        {/* Search Bar */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <View
            style={{
              flexDirection: 'row',
              backgroundColor: colors.background.secondary,
              borderRadius: 12,
              padding: 12,
              alignItems: 'center',
              shadowColor: colors.shadow.medium,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 1,
              shadowRadius: 3,
              elevation: 3,
              borderWidth: 1,
              borderColor: colors.border.primary,
            }}>
            <Search size={20} color={colors.text.muted} />
            <TextInput
              style={{
                flex: 1,
                marginLeft: 12,
                fontSize: 16,
                color: colors.text.primary,
              }}
              placeholder='Search services or equipment...'
              placeholderTextColor={colors.text.muted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <TouchableOpacity>
              <Filter size={20} color={colors.brand.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Tab Selector */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <View
            style={{
              flexDirection: 'row',
              backgroundColor: colors.background.tertiary,
              borderRadius: 12,
              padding: 4,
            }}>
            <TouchableOpacity
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 12,
                borderRadius: 8,
                backgroundColor: activeTab === 'services' ? colors.background.card : 'transparent',
              }}
              onPress={() => setActiveTab('services')}>
              <Wrench
                size={18}
                color={activeTab === 'services' ? colors.brand.primary : colors.text.muted}
              />
              <Text
                style={{
                  marginLeft: 8,
                  fontSize: 14,
                  fontWeight: '600',
                  color: activeTab === 'services' ? colors.brand.primary : colors.text.muted,
                }}>
                Services
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 12,
                borderRadius: 8,
                backgroundColor: activeTab === 'equipment' ? colors.background.card : 'transparent',
              }}
              onPress={() => setActiveTab('equipment')}>
              <Truck
                size={18}
                color={activeTab === 'equipment' ? colors.brand.primary : colors.text.muted}
              />
              <Text
                style={{
                  marginLeft: 8,
                  fontSize: 14,
                  fontWeight: '600',
                  color: activeTab === 'equipment' ? colors.brand.primary : colors.text.muted,
                }}>
                Equipment
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Categories (only for services) */}
        {activeTab === 'services' && (
          <View style={{ marginBottom: 20 }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: '600',
                color: colors.text.primary,
                marginBottom: 12,
                paddingHorizontal: 20,
              }}>
              Categories
            </Text>
            <FlatList
              data={serviceCategories}
              renderItem={renderCategoryCard}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20 }}
            />
          </View>
        )}

        {/* Content */}
        <View style={{ flex: 1, paddingHorizontal: 20 }}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: '600',
              color: colors.text.primary,
              marginBottom: 12,
            }}>
            {activeTab === 'services' ? 'Available Services' : 'Available Equipment'}
          </Text>
          {activeTab === 'services' ? (
            <FlatList
              data={filteredServices}
              renderItem={({ item }) => (
                <ServiceCard service={item} onPress={() => handleServicePress(item)} />
              )}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            />
          ) : (
            <FlatList
              data={filteredEquipment}
              renderItem={({ item }) => (
                <EquipmentCard equipment={item} onPress={() => handleEquipmentPress(item)} />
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
