export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  avatar?: string;
  rating: number;
  totalBookings: number;
  joinedDate: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export interface Service {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  basePrice: number;
  duration: number;
  rating: number;
  totalReviews: number;
  image: string;
  isAvailable: boolean;
  provider: {
    id: string;
    name: string;
    rating: number;
  };
}

export interface Equipment {
  id: string;
  name: string;
  description: string;
  category: string;
  dailyRate: number;
  weeklyRate: number;
  monthlyRate: number;
  image: string;
  isAvailable: boolean;
  specifications: Record<string, string>;
  location: string;
}

export type BookingStatus = 'booked' | 'in-progress' | 'completed' | 'cancelled';

export interface Booking {
  id: string;
  type: 'service' | 'equipment';
  serviceId?: string;
  equipmentId?: string;
  serviceName: string;
  scheduledDate: string;
  scheduledTime?: string;
  duration: number;
  status: BookingStatus;
  totalPrice: number;
  notes?: string;
  provider: {
    id: string;
    name: string;
    rating: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'booking' | 'promotion' | 'system';
  isRead: boolean;
  createdAt: string;
  bookingId?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (userData: Partial<User> & { password: string }) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => Promise<void>;
}

export interface BookingState {
  bookings: Booking[];
  isLoading: boolean;
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateBookingStatus: (id: string, status: BookingStatus) => void;
  getBookingsByStatus: (status?: BookingStatus) => Booking[];
}

export interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void;
}
