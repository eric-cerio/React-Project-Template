import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { NotificationState, Notification } from '../types';
import { mockNotifications } from '../lib/mock-data';

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      notifications: mockNotifications,

      get unreadCount() {
        return get().notifications.filter((n) => !n.isRead).length;
      },

      markAsRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((notification) =>
            notification.id === id ? { ...notification, isRead: true } : notification,
          ),
        }));
      },

      markAllAsRead: () => {
        set((state) => ({
          notifications: state.notifications.map((notification) => ({
            ...notification,
            isRead: true,
          })),
        }));
      },

      addNotification: (notificationData) => {
        const newNotification: Notification = {
          ...notificationData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          notifications: [newNotification, ...state.notifications],
        }));
      },
    }),
    {
      name: 'notification-storage',
    },
  ),
);
