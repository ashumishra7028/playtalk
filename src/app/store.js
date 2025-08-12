import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import postsReducer from '../features/posts/postsSlice';
import storyReducer from '../features/stories/storiesSlice';
import reelsReducer from '../features/reels/reelsSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        posts: postsReducer,
        stories: storyReducer,
        reels: reelsReducer,
    },
});