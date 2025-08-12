// src/components/ReelsItem.js
import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Video } from 'expo-av';

const { height } = Dimensions.get('window');

export default function ReelsItem({ reel }) {
  return (
    <View style={styles.container}>
      <Video
        source={{ uri: reel.videoUrl }}
        rate={1.0}
        volume={1.0}
        isMuted={false}
        resizeMode="cover"
        shouldPlay
        isLooping
        style={StyleSheet.absoluteFillObject}
      />
      <View style={styles.overlay}>
        <Text style={styles.username}>@{reel.username}</Text>
        <Text style={styles.caption}>{reel.caption}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height,
    backgroundColor: '#000',
  },
  overlay: {
    position: 'absolute',
    bottom: 60,
    left: 10,
  },
  username: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  caption: {
    color: '#fff',
    marginTop: 4,
  },
});
