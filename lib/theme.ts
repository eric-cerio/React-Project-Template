export interface ThemeColors {
  // Background colors
  background: {
    primary: string;
    secondary: string;
    tertiary: string;
    card: string;
    cardElevated: string;
    cardOutlined: string;
  };
  
  // Text colors
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
    inverse: string;
    muted: string;
  };
  
  // Border colors
  border: {
    primary: string;
    secondary: string;
    accent: string;
  };
  
  // Brand colors - Easy to change! Just update these values
  brand: {
    primary: string;    // Main brand color (buttons, links, etc.)
    secondary: string;  // Secondary brand color
    accent: string;     // Accent color for highlights
    success: string;    // Success states
    warning: string;    // Warning states
    error: string;      // Error states
    info: string;       // Info states
  };
  
  // Status colors
  status: {
    available: {
      background: string;
      text: string;
    };
    busy: {
      background: string;
      text: string;
    };
    booked: {
      background: string;
      text: string;
    };
    inProgress: {
      background: string;
      text: string;
    };
    completed: {
      background: string;
      text: string;
    };
    cancelled: {
      background: string;
      text: string;
    };
  };
  
  // Interactive colors
  interactive: {
    primary: string;
    secondary: string;
    disabled: string;
    hover: string;
    active: string;
  };
  
  // Shadow colors
  shadow: {
    light: string;
    medium: string;
    heavy: string;
  };
}

export const lightTheme: ThemeColors = {
  background: {
    primary: '#f8fafc',
    secondary: '#ffffff',
    tertiary: '#f3f4f6',
    card: '#ffffff',
    cardElevated: '#ffffff',
    cardOutlined: '#ffffff',
  },
  
  text: {
    primary: '#111827',
    secondary: '#374151',
    tertiary: '#6b7280',
    inverse: '#ffffff',
    muted: '#9ca3af',
  },
  
  border: {
    primary: '#e5e7eb',
    secondary: '#d1d5db',
    accent: '#bfdbfe',
  },
  
  // 🎨 BRAND COLORS - Change these to update the entire app's color scheme!
  brand: {
    primary: '#2563eb',    // Blue - Change to '#dc2626' for red, '#059669' for green, etc.
    secondary: '#10b981',  // Green
    accent: '#f97316',     // Orange
    success: '#10b981',    // Green
    warning: '#f59e0b',    // Yellow
    error: '#ef4444',      // Red
    info: '#3b82f6',       // Blue
  },
  
  status: {
    available: {
      background: '#d1fae5',
      text: '#047857',
    },
    busy: {
      background: '#fee2e2',
      text: '#dc2626',
    },
    booked: {
      background: '#dbeafe',
      text: '#1d4ed8',
    },
    inProgress: {
      background: '#fef3c7',
      text: '#d97706',
    },
    completed: {
      background: '#d1fae5',
      text: '#047857',
    },
    cancelled: {
      background: '#fee2e2',
      text: '#dc2626',
    },
  },
  
  interactive: {
    primary: '#2563eb',
    secondary: '#10b981',
    disabled: '#9ca3af',
    hover: '#1d4ed8',
    active: '#1e40af',
  },
  
  shadow: {
    light: 'rgba(0, 0, 0, 0.05)',
    medium: 'rgba(0, 0, 0, 0.1)',
    heavy: 'rgba(0, 0, 0, 0.2)',
  },
};

export const darkTheme: ThemeColors = {
  background: {
    primary: '#111827',
    secondary: '#1f2937',
    tertiary: '#374151',
    card: '#1f2937',
    cardElevated: '#1f2937',
    cardOutlined: '#1f2937',
  },
  
  text: {
    primary: '#ffffff',
    secondary: '#e5e7eb',
    tertiary: '#d1d5db',
    inverse: '#111827',
    muted: '#6b7280',
  },
  
  border: {
    primary: '#374151',
    secondary: '#4b5563',
    accent: '#3b82f6',
  },
  
  // 🎨 BRAND COLORS - Dark theme versions
  brand: {
    primary: '#3b82f6',    // Lighter blue for dark theme
    secondary: '#10b981',  // Green
    accent: '#f97316',     // Orange
    success: '#10b981',    // Green
    warning: '#f59e0b',    // Yellow
    error: '#ef4444',      // Red
    info: '#3b82f6',       // Blue
  },
  
  status: {
    available: {
      background: '#065f46',
      text: '#6ee7b7',
    },
    busy: {
      background: '#7f1d1d',
      text: '#fca5a5',
    },
    booked: {
      background: '#1e3a8a',
      text: '#93c5fd',
    },
    inProgress: {
      background: '#92400e',
      text: '#fcd34d',
    },
    completed: {
      background: '#065f46',
      text: '#6ee7b7',
    },
    cancelled: {
      background: '#7f1d1d',
      text: '#fca5a5',
    },
  },
  
  interactive: {
    primary: '#3b82f6',
    secondary: '#10b981',
    disabled: '#6b7280',
    hover: '#60a5fa',
    active: '#2563eb',
  },
  
  shadow: {
    light: 'rgba(0, 0, 0, 0.2)',
    medium: 'rgba(0, 0, 0, 0.3)',
    heavy: 'rgba(0, 0, 0, 0.5)',
  },
};

export const getThemeColors = (isDark: boolean): ThemeColors => {
  return isDark ? darkTheme : lightTheme;
};

// Utility functions for common color combinations
export const getCardStyle = (isDark: boolean, variant: 'default' | 'elevated' | 'outlined' = 'default') => {
  const colors = getThemeColors(isDark);
  
  switch (variant) {
    case 'elevated':
      return {
        backgroundColor: colors.background.cardElevated,
        shadowColor: colors.shadow.medium,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 3.84,
        elevation: 5,
      };
    case 'outlined':
      return {
        backgroundColor: colors.background.cardOutlined,
        borderWidth: 1,
        borderColor: colors.border.primary,
      };
    default:
      return {
        backgroundColor: colors.background.card,
        shadowColor: colors.shadow.light,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 1,
        shadowRadius: 2,
        elevation: 2,
      };
  }
};

export const getTextStyle = (isDark: boolean, variant: 'primary' | 'secondary' | 'tertiary' | 'muted' = 'primary') => {
  const colors = getThemeColors(isDark);
  
  switch (variant) {
    case 'secondary':
      return { color: colors.text.secondary };
    case 'tertiary':
      return { color: colors.text.tertiary };
    case 'muted':
      return { color: colors.text.muted };
    default:
      return { color: colors.text.primary };
  }
};

export const getStatusStyle = (isDark: boolean, status: keyof ThemeColors['status']) => {
  const colors = getThemeColors(isDark);
  const statusColors = colors.status[status];
  
  return {
    backgroundColor: statusColors.background,
    color: statusColors.text,
  };
};
