// src/screens/ReelsScreen.js
import React from 'react';
import { View, FlatList, Dimensions, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import ReelsItem from '../components/ReelsItem';

const { height } = Dimensions.get('window');

export default function ReelsScreen() {
  const reels = useSelector((state) => state.reels.reels);

  return (
    <FlatList
      data={reels}
      pagingEnabled
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <ReelsItem reel={item} />}
      showsVerticalScrollIndicator={false}
      snapToInterval={height}
      decelerationRate="fast"
    />
  );
}
