// src/screens/StoryViewerScreen.js

import React, { useEffect, useRef } from 'react';
import { View, Text, Image, StyleSheet, TouchableWithoutFeedback, Animated } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

const StoryViewerScreen = () => {
  const navigation = useNavigation();
  const { story } = useRoute().params;

  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 5000, // 5 seconds
      useNativeDriver: false,
    }).start(() => navigation.goBack());
  }, []);

  return (
    <TouchableWithoutFeedback onPress={() => navigation.goBack()}>
      <View style={styles.container}>
        {/* Progress Bar */}
        <Animated.View
          style={[
            styles.progressBar,
            {
              width: progress.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        />
        {/* Top info */}
        <View style={styles.header}>
          <Image source={{ uri: story.avatar }} style={styles.avatar} />
          <Text style={styles.username}>{story.username}</Text>
        </View>
        {/* Story Image */}
        <Image
          source={{ uri: story.storyImage || 'https://source.unsplash.com/800x1400/?nature' }}
          style={styles.storyImage}
        />
      </View>
    </TouchableWithoutFeedback>
  );
};

export default StoryViewerScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  progressBar: {
    height: 4,
    backgroundColor: '#fff',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginTop: 30,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 8,
  },
  username: {
    color: '#fff',
    fontWeight: 'bold',
  },
  storyImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
    marginTop: 40,
  },
});
