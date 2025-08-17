import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const signupSchema = z
  .object({
    firstName: z.string().min(2, 'First name must be at least 2 characters'),
    lastName: z.string().min(2, 'Last name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email address'),
    phoneNumber: z.string().min(10, 'Please enter a valid phone number'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

export const bookingSchema = z
  .object({
    serviceId: z.string().optional(),
    equipmentId: z.string().optional(),
    scheduledDate: z.string(),
    scheduledTime: z.string().optional(),
    duration: z.number().min(1, 'Duration must be at least 1'),
    notes: z.string().optional(),
  })
  .refine((data) => data.serviceId || data.equipmentId, {
    message: 'Either service or equipment must be selected',
  });

export const profileUpdateSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  phoneNumber: z.string().min(10, 'Please enter a valid phone number'),
});

export type LoginForm = z.infer<typeof loginSchema>;
export type SignupForm = z.infer<typeof signupSchema>;
export type BookingForm = z.infer<typeof bookingSchema>;
export type ProfileUpdateForm = z.infer<typeof profileUpdateSchema>;
