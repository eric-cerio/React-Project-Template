import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Moon, Sun, Monitor, Bell, Shield, HelpCircle, LogOut } from 'lucide-react-native';

import { Card } from '../../components/ui/Card';
import { Switch } from '../../components/ui/Switch';
import { useThemeStore } from '../../stores/theme-store';
import { useAuthStore } from '../../stores/auth-store';

export default function SettingsScreen() {
  const router = useRouter();
  const { theme, isDark, colors, setTheme } = useThemeStore();
  const { logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.replace('/(auth)/login');
  };

  const getThemeIcon = () => {
    switch (theme) {
      case 'dark':
        return <Moon size={20} color={colors.text.primary} />;
      case 'light':
        return <Sun size={20} color={colors.text.primary} />;
      default:
        return <Monitor size={20} color={colors.text.primary} />;
    }
  };

  const getThemeLabel = () => {
    switch (theme) {
      case 'dark':
        return 'Dark Mode';
      case 'light':
        return 'Light Mode';
      default:
        return 'System';
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.primary }}>
      <ScrollView style={{ flex: 1 }}>
        {/* Header */}
        <View style={{ 
          flexDirection: 'row', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          padding: 16, 
          borderBottomWidth: 1, 
          borderBottomColor: colors.border.primary
        }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{ 
              padding: 8, 
              borderRadius: 8, 
              backgroundColor: colors.background.tertiary
            }}>
            <ArrowLeft size={20} color={colors.text.primary} />
          </TouchableOpacity>
          <Text style={{ 
            fontSize: 18, 
            fontWeight: '600', 
            color: colors.text.primary
          }}>
            Settings
          </Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={{ padding: 16, gap: 24 }}>
          {/* Appearance Section */}
          <Card style={{ padding: 16 }}>
            <Text style={{ 
              fontSize: 18, 
              fontWeight: '600', 
              marginBottom: 16, 
              color: colors.text.primary
            }}>
              Appearance
            </Text>
            
            {/* Dark Mode Toggle */}
            <View style={{ 
              flexDirection: 'row', 
              alignItems: 'center', 
              justifyContent: 'space-between', 
              paddingVertical: 12 
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                {getThemeIcon()}
                <View>
                  <Text style={{ 
                    fontWeight: '500', 
                    color: colors.text.primary
                  }}>
                    Dark Mode
                  </Text>
                  <Text style={{ 
                    fontSize: 14, 
                    color: colors.text.muted
                  }}>
                    {getThemeLabel()}
                  </Text>
                </View>
              </View>
              <Switch
                value={isDark}
                onValueChange={(value) => setTheme(value ? 'dark' : 'light')}
              />
            </View>

            {/* Theme Options */}
            <View style={{ marginTop: 16, gap: 8 }}>
              <TouchableOpacity
                onPress={() => setTheme('light')}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: 12,
                  borderRadius: 8,
                  backgroundColor: theme === 'light'
                    ? colors.border.accent
                    : colors.background.tertiary,
                  borderWidth: 1,
                  borderColor: theme === 'light'
                    ? colors.brand.primary
                    : 'transparent',
                }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <Sun size={20} color={colors.text.primary} />
                  <Text style={{ 
                    fontWeight: '500', 
                    color: colors.text.primary
                  }}>
                    Light Mode
                  </Text>
                </View>
                {theme === 'light' && (
                  <View style={{ 
                    width: 8, 
                    height: 8, 
                    borderRadius: 4, 
                    backgroundColor: colors.brand.primary
                  }} />
                )}
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setTheme('dark')}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: 12,
                  borderRadius: 8,
                  backgroundColor: theme === 'dark'
                    ? colors.border.accent
                    : colors.background.tertiary,
                  borderWidth: 1,
                  borderColor: theme === 'dark'
                    ? colors.brand.primary
                    : 'transparent',
                }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <Moon size={20} color={colors.text.primary} />
                  <Text style={{ 
                    fontWeight: '500', 
                    color: colors.text.primary
                  }}>
                    Dark Mode
                  </Text>
                </View>
                {theme === 'dark' && (
                  <View style={{ 
                    width: 8, 
                    height: 8, 
                    borderRadius: 4, 
                    backgroundColor: colors.brand.primary
                  }} />
                )}
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setTheme('system')}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: 12,
                  borderRadius: 8,
                  backgroundColor: theme === 'system'
                    ? colors.border.accent
                    : colors.background.tertiary,
                  borderWidth: 1,
                  borderColor: theme === 'system'
                    ? colors.brand.primary
                    : 'transparent',
                }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <Monitor size={20} color={colors.text.primary} />
                  <Text style={{ 
                    fontWeight: '500', 
                    color: colors.text.primary
                  }}>
                    System Default
                  </Text>
                </View>
                {theme === 'system' && (
                  <View style={{ 
                    width: 8, 
                    height: 8, 
                    borderRadius: 4, 
                    backgroundColor: colors.brand.primary
                  }} />
                )}
              </TouchableOpacity>
            </View>
          </Card>

          {/* Notifications Section */}
          <Card style={{ padding: 16 }}>
            <Text style={{ 
              fontSize: 18, 
              fontWeight: '600', 
              marginBottom: 16, 
              color: colors.text.primary
            }}>
              Notifications
            </Text>
            
            <View style={{ 
              flexDirection: 'row', 
              alignItems: 'center', 
              justifyContent: 'space-between', 
              paddingVertical: 12 
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Bell size={20} color={colors.text.primary} />
                <Text style={{ 
                  fontWeight: '500', 
                  color: colors.text.primary
                }}>
                  Push Notifications
                </Text>
              </View>
              <Switch value={true} onValueChange={() => {}} />
            </View>
          </Card>

          {/* Privacy & Security */}
          <Card style={{ padding: 16 }}>
            <Text style={{ 
              fontSize: 18, 
              fontWeight: '600', 
              marginBottom: 16, 
              color: colors.text.primary
            }}>
              Privacy & Security
            </Text>
            
            <TouchableOpacity style={{ 
              flexDirection: 'row', 
              alignItems: 'center', 
              justifyContent: 'space-between', 
              paddingVertical: 12 
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Shield size={20} color={colors.text.primary} />
                <Text style={{ 
                  fontWeight: '500', 
                  color: colors.text.primary
                }}>
                  Privacy Policy
                </Text>
              </View>
            </TouchableOpacity>
          </Card>

          {/* Help & Support */}
          <Card style={{ padding: 16 }}>
            <Text style={{ 
              fontSize: 18, 
              fontWeight: '600', 
              marginBottom: 16, 
              color: colors.text.primary
            }}>
              Help & Support
            </Text>
            
            <TouchableOpacity style={{ 
              flexDirection: 'row', 
              alignItems: 'center', 
              justifyContent: 'space-between', 
              paddingVertical: 12 
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <HelpCircle size={20} color={colors.text.primary} />
                <Text style={{ 
                  fontWeight: '500', 
                  color: colors.text.primary
                }}>
                  Help Center
                </Text>
              </View>
            </TouchableOpacity>
          </Card>

          {/* Logout */}
          <TouchableOpacity
            onPress={handleLogout}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              padding: 16,
              backgroundColor: colors.brand.error + '20',
              borderRadius: 8,
              borderWidth: 1,
              borderColor: colors.brand.error + '40',
            }}>
            <LogOut size={20} color={colors.brand.error} />
            <Text style={{ 
              fontWeight: '500', 
              color: colors.brand.error
            }}>
              Log Out
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
