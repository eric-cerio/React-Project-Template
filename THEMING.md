# 🎨 Theming System

This app uses a centralized theming system that makes it easy to maintain consistent colors and quickly change the entire app's color scheme.

## 🚀 Quick Color Changes

To change the app's primary color, simply update the brand colors in `lib/theme.ts`:

### Change Primary Brand Color

```typescript
// In lib/theme.ts - Light Theme
brand: {
  primary: '#dc2626',    // Change from blue to red
  // ... other colors
}

// In lib/theme.ts - Dark Theme
brand: {
  primary: '#ef4444',    // Lighter red for dark theme
  // ... other colors
}
```

### Popular Color Schemes

```typescript
// Blue (Current)
primary: '#2563eb';

// Red
primary: '#dc2626';

// Green
primary: '#059669';

// Purple
primary: '#7c3aed';

// Orange
primary: '#ea580c';

// Pink
primary: '#db2777';
```

## 🏗️ Theme Structure

The theme system is organized into logical categories:

### Background Colors

- `primary`: Main app background
- `secondary`: Card backgrounds
- `tertiary`: Subtle backgrounds
- `card`: Card component backgrounds
- `cardElevated`: Elevated card backgrounds
- `cardOutlined`: Outlined card backgrounds

### Text Colors

- `primary`: Main text color
- `secondary`: Secondary text
- `tertiary`: Tertiary text
- `inverse`: Text on colored backgrounds
- `muted`: Muted/subtle text

### Brand Colors

- `primary`: Main brand color (buttons, links)
- `secondary`: Secondary brand color
- `accent`: Accent color for highlights
- `success`: Success states
- `warning`: Warning states
- `error`: Error states
- `info`: Info states

### Status Colors

- `available`: Available status
- `busy`: Busy status
- `booked`: Booked status
- `inProgress`: In progress status
- `completed`: Completed status
- `cancelled`: Cancelled status

## 🛠️ Usage in Components

### Using Theme Colors

```typescript
import { useThemeStore } from '../stores/theme-store';

const MyComponent = () => {
  const { colors } = useThemeStore();

  return (
    <View style={{ backgroundColor: colors.background.primary }}>
      <Text style={{ color: colors.text.primary }}>
        Hello World
      </Text>
      <Button style={{ backgroundColor: colors.brand.primary }}>
        Click Me
      </Button>
    </View>
  );
};
```

### Using Utility Functions

```typescript
import { getCardStyle, getTextStyle, getStatusStyle } from '../lib/theme';

const MyComponent = () => {
  const { isDark } = useThemeStore();

  return (
    <View style={getCardStyle(isDark, 'elevated')}>
      <Text style={getTextStyle(isDark, 'primary')}>
        Card Content
      </Text>
      <View style={getStatusStyle(isDark, 'completed')}>
        Completed
      </View>
    </View>
  );
};
```

## 🎯 Benefits

1. **Centralized Management**: All colors in one place
2. **Easy Updates**: Change colors globally by updating theme files
3. **Consistency**: Ensures consistent color usage across the app
4. **Dark Mode Support**: Automatic dark/light theme switching
5. **Type Safety**: Full TypeScript support with autocomplete
6. **Maintainability**: Easy to maintain and update

## 🔧 Advanced Customization

### Adding New Color Categories

```typescript
// In lib/theme.ts
export interface ThemeColors {
  // ... existing categories

  // New category
  custom: {
    special: string;
    highlight: string;
  };
}

export const lightTheme: ThemeColors = {
  // ... existing colors

  custom: {
    special: '#ff6b6b',
    highlight: '#4ecdc4',
  },
};
```

### Creating Custom Utility Functions

```typescript
// In lib/theme.ts
export const getCustomStyle = (isDark: boolean, type: 'special' | 'highlight') => {
  const colors = getThemeColors(isDark);

  return {
    backgroundColor: colors.custom[type],
    color: colors.text.inverse,
  };
};
```

## 🚨 Important Notes

- Always use the theme system instead of hardcoded colors
- Test both light and dark themes when making changes
- Use semantic color names (e.g., `brand.primary` instead of `#2563eb`)
- The theme automatically updates when switching between light/dark modes
