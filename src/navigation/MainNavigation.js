// src/navigation/MainNavigator.js

import React from 'react';
import { useSelector } from 'react-redux';
import RootNavigator from './RootNavigator';
import AppTabs from './AppTabs'; // Your authenticated app navigation

const MainNavigator = () => {
  const { token } = useSelector((state) => state.auth); // Safe here — inside Provider
  return token ? <AppTabs /> : <RootNavigator />;
};

export default MainNavigator;
