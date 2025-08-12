import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  Button,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addComment } from '../features/posts/postsSlice';

export default function CommentsScreen({ route }) {
  const { postId } = route.params;
  const post = useSelector((state) =>
    state.posts.posts.find((p) => p.id === postId)
  );
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [text, setText] = useState('');

  const handleAddComment = () => {
    if (text.trim()) {
      dispatch(
        addComment({
          postId,
          text,
          username: user?.username || user?.email || 'User',
        })
      );
      setText('');
    }
  };

  if (!post) return <Text>Post not found.</Text>;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <FlatList
        data={post.comments}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <View style={styles.comment}>
            <Text style={styles.username}>{item.username}</Text>
            <Text>{item.text}</Text>
          </View>
        )}
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Add a comment..."
          value={text}
          onChangeText={setText}
        />
        <Button title="Post" onPress={handleAddComment} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  comment: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  username: {
    fontWeight: 'bold',
    marginBottom: 2,
  },
  inputContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 10,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#ccc',
  },
  input: {
    flex: 1,
    padding: 8,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    marginRight: 8,
  },
});
