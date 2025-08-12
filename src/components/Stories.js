// src/components/Stories.js

import React from 'react';
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import * as ImagePicker from 'expo-image-picker';
import { addStory } from '../features/stories/storiesSlice';

export default function Stories({ navigation }) {
  const dispatch = useDispatch();
  const stories = useSelector((state) => state.stories.items);
  const { username, avatar } = useSelector((state) => state.auth);

  const handleAddStory = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert('Permission denied', 'Camera roll access is required to upload a story.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1,
      });

      if (!result.canceled) {
        const imageUri = result.assets[0].uri;
        const newStory = {
          id: Date.now().toString(),
          username,
          avatar,
          storyImage: imageUri,
        };

        dispatch(addStory(newStory));
      }
    } catch (error) {
      console.log('Error selecting image:', error);
    }
  };

  const renderStory = ({ item }) => (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate('StoryViewer', {
          story: item,
        })
      }
    >
      <View style={styles.storyItem}>
        <Image source={{ uri: item.avatar }} style={styles.avatar} />
        <Text style={styles.username}>{item.username}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={[{ id: 'your_story', username: 'Your Story', avatar }, ...stories]}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={({ item }) =>
          item.id === 'your_story' ? (
            <TouchableOpacity onPress={handleAddStory}>
              <View style={styles.storyItem}>
                <Image source={{ uri: avatar }} style={[styles.avatar, styles.addBorder]} />
                <Text style={styles.username}>Your Story</Text>
              </View>
            </TouchableOpacity>
          ) : (
            renderStory({ item })
          )
        }
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 10, paddingLeft: 10 },
  storyItem: { alignItems: 'center', marginRight: 12 },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#c13584',
  },
  addBorder: {
    borderColor: '#0095f6',
  },
  username: { marginTop: 4, fontSize: 12 },
});
