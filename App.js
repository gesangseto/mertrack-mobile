import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import ToastComponent from './src/components/ToastComponent';

export default function App() {
  return (
    <NavigationContainer>
      <AppNavigator />
      <ToastComponent />
    </NavigationContainer>
  );
}
