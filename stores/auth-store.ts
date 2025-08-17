import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState, User } from '../types';

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });

        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 1500));

          // Mock user data
          const user: User = {
            id: '1',
            email,
            firstName: 'John',
            lastName: 'Doe',
            phoneNumber: '+1234567890',
            avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
            rating: 4.8,
            totalBookings: 12,
            joinedDate: '2023-06-15',
          };

          set({
            user,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw new Error('Login failed. Please check your credentials.');
        }
      },

      signup: async (userData) => {
        set({ isLoading: true });

        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 2000));

          const user: User = {
            id: Date.now().toString(),
            email: userData.email!,
            firstName: userData.firstName!,
            lastName: userData.lastName!,
            phoneNumber: userData.phoneNumber!,
            rating: 0,
            totalBookings: 0,
            joinedDate: new Date().toISOString().split('T')[0],
          };

          set({
            user,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw new Error('Signup failed. Please try again.');
        }
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      },

      updateProfile: async (updates) => {
        const { user } = get();
        if (!user) throw new Error('No user logged in');

        set({ isLoading: true });

        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 1000));

          const updatedUser = { ...user, ...updates };
          set({
            user: updatedUser,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw new Error('Failed to update profile');
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
