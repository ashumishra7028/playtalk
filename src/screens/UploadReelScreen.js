// src/screens/UploadReelScreen.js
import React, { useState } from 'react';
import { View, Button, TextInput, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useDispatch } from 'react-redux';
import { addReel } from '../features/reels/reelsSlice';
import { useNavigation } from '@react-navigation/native';
import uuid from 'react-native-uuid';

export default function UploadReelScreen() {
  const [caption, setCaption] = useState('');
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const handlePickVideo = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Videos,
      allowsEditing: false,
    });

    if (!result.canceled) {
      dispatch(addReel({
        id: uuid.v4(),
        username: 'john',
        caption,
        videoUrl: result.assets[0].uri,
      }));
      navigation.navigate('Reels');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter caption..."
        value={caption}
        onChangeText={setCaption}
        style={styles.input}
      />
      <Button title="Pick Reel Video" onPress={handlePickVideo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  input: {
    borderBottomWidth: 1,
    marginBottom: 20,
  },
});
