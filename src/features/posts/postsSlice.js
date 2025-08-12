import { createSlice, nanoid } from '@reduxjs/toolkit';

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    posts: [],
  },
  reducers: {
    addPost: (state, action) => {
      state.posts.unshift({
        id: nanoid(),
        ...action.payload,
        createdAt: new Date().toISOString(),
        likes: 0,
        liked: false,
        comments: [],
         user: {
        username: 'john',
        avatar: 'https://i.pravatar.cc/150?img=1',
      },
      });
    },
    toggleLike: (state, action) => {
      const post = state.posts.find((p) => p.id === action.payload);
      if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
      }
    },
      addComment: (state, action) => {
      const { postId, text, username } = action.payload;
      const post = state.posts.find((p) => p.id === postId);
      if (post) {
        post.comments.push({
          id: nanoid(),
          text,
          username,
          createdAt: new Date().toISOString(),
        });
      }
    },
  },
});

export const { addPost, toggleLike, addComment } = postsSlice.actions;
export default postsSlice.reducer;
