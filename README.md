# Words React Native App

A React Native application built with Expo for learning and practicing vocabulary.

## Prerequisites

- Node.js (LTS version recommended)
- npm or yarn
- iOS Simulator (for iOS development)
- Android Studio and Android Emulator (for Android development)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)

## Getting Started

1. Clone the repository
   ```bash
   git clone https://github.com/joelai1234/words-react-native.git
   cd words-react-native
   ```

2. Install dependencies
   ```bash
   npm install
   ```

## Running the App

You can run the app in different environments:

1. Start the development server
   ```bash
   npm start
   # or
   npx expo start
   ```

2. Run on specific platforms
   ```bash
   # For iOS
   npm run ios

   # For Android
   npm run android

   # For web
   npm run web
   ```

## Testing

The project uses Jest for testing. Here are the available test commands:

```bash
# Run all tests
npm test

# Run tests in watch mode (for development)
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

## Development

- The main application code is in the `app` directory
- This project uses [Expo Router](https://docs.expo.dev/router/introduction/) for file-based routing
- Components are located in the `components` directory
- Tests are located in the `__tests__` directory

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator/device
- `npm run web` - Run in web browser
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run reset-project` - Reset the project to a fresh state

## Learn More

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/)

## Contributing

Feel free to submit issues and enhancement requests.

## License

This project is private and proprietary.