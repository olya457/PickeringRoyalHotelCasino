import React from 'react';
import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {JourneyRouter} from './src/navigation/JourneyRouter';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      <JourneyRouter />
    </SafeAreaProvider>
  );
}

export default App;
