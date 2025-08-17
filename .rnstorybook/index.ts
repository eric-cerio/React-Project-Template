import * as React from 'react';
import { View, Text } from 'react-native';

// Simple in-memory storage for Storybook
const memoryStorage = {
  data: {} as Record<string, string>,
  getItem: async (key: string): Promise<string | null> => {
    return memoryStorage.data[key] || null;
  },
  setItem: async (key: string, value: string): Promise<void> => {
    memoryStorage.data[key] = value;
  },
};

// Create a simple Storybook component
const StorybookUIRoot: React.FC = () => {
  return React.createElement(
    View,
    {
      style: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
    },
    [
      React.createElement(
        Text,
        {
          key: 'title',
          style: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
        },
        'Storybook',
      ),
      React.createElement(
        Text,
        {
          key: 'subtitle',
          style: { fontSize: 16, marginBottom: 10 },
        },
        'React Native Storybook is loading...',
      ),
      React.createElement(
        Text,
        {
          key: 'description',
          style: { fontSize: 14, color: '#666' },
        },
        'This is a simplified version while we resolve the native module issues.',
      ),
    ],
  );
};

export default StorybookUIRoot;
