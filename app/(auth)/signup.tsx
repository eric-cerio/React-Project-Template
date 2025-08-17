import React from 'react';
import { View, Text, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, Link } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Lock, User, Phone } from 'lucide-react-native';

import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuthStore } from '../../stores/auth-store';
import { useThemeStore } from '../../stores/theme-store';
import { signupSchema, SignupForm } from '../../lib/schemas';

export default function SignupScreen() {
  const router = useRouter();
  const { signup, isLoading } = useAuthStore();
  const { isDark, colors } = useThemeStore();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data: SignupForm) => {
    try {
      await signup(data);
      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('Signup Failed', error instanceof Error ? error.message : 'Please try again');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.primary }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1, padding: 24, paddingTop: 48 }}
          keyboardShouldPersistTaps='handled'>
          <View style={{ alignItems: 'center', marginBottom: 32 }}>
            <Text
              style={{
                fontSize: 28,
                fontWeight: 'bold',
                color: colors.text.primary,
                marginBottom: 8,
              }}>
              Create Account
            </Text>
            <Text
              style={{
                fontSize: 16,
                color: colors.text.tertiary,
                textAlign: 'center',
              }}>
              Join us to access professional services and equipment
            </Text>
          </View>

          <View style={{ marginBottom: 32 }}>
            <View
              style={{
                flexDirection: 'row',
                gap: 12,
                marginBottom: 16,
              }}>
              <Controller
                control={control}
                name='firstName'
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label='First Name'
                    placeholder='First name'
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.firstName?.message}
                    leftIcon={<User size={20} color={colors.interactive.disabled} />}
                    containerStyle={{ flex: 1, marginBottom: 0 }}
                  />
                )}
              />

              <Controller
                control={control}
                name='lastName'
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label='Last Name'
                    placeholder='Last name'
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.lastName?.message}
                    leftIcon={<User size={20} color={colors.interactive.disabled} />}
                    containerStyle={{ flex: 1, marginBottom: 0 }}
                  />
                )}
              />
            </View>

            <Controller
              control={control}
              name='email'
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label='Email Address'
                  type='email'
                  placeholder='Enter your email'
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.email?.message}
                  leftIcon={<Mail size={20} color={colors.interactive.disabled} />}
                />
              )}
            />

            <Controller
              control={control}
              name='phoneNumber'
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label='Phone Number'
                  type='phone'
                  placeholder='Enter your phone number'
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.phoneNumber?.message}
                  leftIcon={<Phone size={20} color={colors.interactive.disabled} />}
                />
              )}
            />

            <Controller
              control={control}
              name='password'
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label='Password'
                  type='password'
                  placeholder='Create a password'
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.password?.message}
                  leftIcon={<Lock size={20} color={colors.interactive.disabled} />}
                />
              )}
            />

            <Controller
              control={control}
              name='confirmPassword'
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label='Confirm Password'
                  type='password'
                  placeholder='Confirm your password'
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.confirmPassword?.message}
                  leftIcon={<Lock size={20} color={colors.interactive.disabled} />}
                />
              )}
            />
          </View>

          <Button
            title='Create Account'
            onPress={handleSubmit(onSubmit)}
            isLoading={isLoading}
            style={{ marginBottom: 24 }}
          />

          <View style={{ alignItems: 'center' }}>
            <Text
              style={{
                fontSize: 14,
                color: colors.text.muted,
                marginBottom: 8,
              }}>
              Already have an account?{' '}
            </Text>
            <Link href='/(auth)/login' asChild>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: colors.interactive.active,
                }}>
                Sign in here
              </Text>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
