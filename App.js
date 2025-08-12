import React from 'react';
import { Provider } from 'react-redux';
import { store } from './src/app/store';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/navigation/RootNavigator';
import AppTabs from './src/navigation/AppTabs'; // Assuming you have AppTabs
import MainNavigator from './src/navigation/MainNavigation'; // We’ll create this

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <MainNavigator />
      </NavigationContainer>
    </Provider>
  );
}
