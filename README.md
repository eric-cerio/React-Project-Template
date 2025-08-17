# BuildMate

A React Native mobile application built with Expo for construction and building services.

## 📋 Requirements

### System Requirements

- **Node.js**: 18.0.0 or higher
- **npm**: 9.0.0 or higher (or yarn 1.22.0+)
- **Git**: Latest version

### iOS Development

- **macOS**: Required for iOS development
- **Xcode**: 15.0 or higher
- **iOS Simulator**: iOS 18.3 or higher
- **CocoaPods**: Latest version

### Android Development

- **Android Studio**: Latest version
- **Android SDK**: API level 35 (Android 15)
- **Android Emulator**: API level 35 or higher
- **Java Development Kit (JDK)**: 17 or higher

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd buildmate
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Install Expo CLI (if not already installed)

```bash
npm install -g @expo/cli
```

## 🛠️ Development Setup

### Prerequisites

Before running the app, ensure you have:

1. **Expo CLI** installed globally
2. **iOS Simulator** (for iOS development on macOS)
3. **Android Emulator** (for Android development)
4. **Development build** configured (not Expo Go)

### Creating a Development Build

This project uses Expo Development Builds instead of Expo Go for better performance and access to native modules.

#### 1. Install EAS CLI

```bash
npm install -g eas-cli
```

#### 2. Login to Expo

```bash
eas login
```

#### 3. Configure EAS Build

```bash
eas build:configure
```

#### 4. Create Development Builds

**For iOS:**

```bash
eas build --platform ios --profile development
```

**For Android:**

```bash
eas build --platform android --profile development
```

#### 5. Install Development Builds

After the build completes, install the development build on your device/simulator:

- **iOS**: Download the `.ipa` file and install via Xcode or TestFlight
- **Android**: Download the `.apk` file and install on your device/emulator

## 🏃‍♂️ Running the App

### Development Mode

```bash
# Start the development server
npm run dev
# or
npx expo start
```

### Platform-Specific Commands

**iOS:**

```bash
npx expo run:ios
```

**Android:**

```bash
npx expo run:android
```

**Web:**

```bash
npm run build:web
```

## 📱 Platform-Specific Notes

### iOS

- Requires macOS for development
- Use iOS Simulator with iOS 18.3 or higher
- Ensure Xcode is properly configured
- May require additional setup for camera and other native features

### Android

- Works on Windows, macOS, and Linux
- Use Android Emulator with API level 35 or higher
- Ensure Android Studio and SDK are properly configured
- May require additional setup for camera and other native features

## 🧪 Testing

### Linting

```bash
npm run lint
```

### Formatting

```bash
# Format code
npm run format

# Check formatting
npm run format:check
```

## 📦 Build Scripts

- `npm run dev` - Start development server
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run build:web` - Build for web
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory for any environment-specific variables.

### App Configuration

The app configuration is located in `app.json` and includes:

- App name and version
- Platform-specific settings
- Native module configurations
- Build settings

## 📚 Dependencies

### Key Dependencies

- **Expo SDK**: 53.0.19
- **React Native**: 0.79.5
- **React**: 19.0.0
- **Expo Router**: 5.1.3
- **NativeWind**: 4.1.23 (Tailwind CSS for React Native)
- **Zustand**: 5.0.6 (State management)
- **React Hook Form**: 7.60.0
- **Zod**: 4.0.5 (Schema validation)

### Native Modules

- **expo-camera**: Camera functionality
- **expo-image-picker**: Image selection
- **expo-haptics**: Haptic feedback
- **expo-blur**: Blur effects
- **react-native-reanimated**: Animations
- **react-native-gesture-handler**: Gesture handling

## 🐛 Troubleshooting

### Common Issues

1. **Metro bundler issues**: Clear cache with `npx expo start --clear`
2. **iOS build failures**: Ensure Xcode and iOS Simulator are properly configured
3. **Android build failures**: Check Android SDK and emulator setup
4. **Development build issues**: Ensure you're using the development build, not Expo Go

### Getting Help

- Check the [Expo documentation](https://docs.expo.dev/)
- Review [React Native documentation](https://reactnative.dev/)
- Check the [NativeWind documentation](https://www.nativewind.dev/)

## 📄 License

[Add your license information here]
