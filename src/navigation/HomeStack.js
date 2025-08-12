// src/navigation/HomeStack.js

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import CommentsScreen from '../screens/commentsScreen';
import StoryViewerScreen from '../screens/StoryViewerScreen';
import UploadStoryScreen from '../screens/UploadStoryScreen';

const Stack = createNativeStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Feed" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Comments" component={CommentsScreen} />
      <Stack.Screen name="StoryViewer" component={StoryViewerScreen} options={{ headerShown: false }} />
      <Stack.Screen name="UploadStory" component={UploadStoryScreen} />
    </Stack.Navigator>
  );
}
