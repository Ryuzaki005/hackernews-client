import { configureStore } from '@reduxjs/toolkit';
import postsReducer from './postsSlice';
import storyReducer from './storySlice';

export const store = configureStore({
  reducer: {
    posts: postsReducer,
    story: storyReducer,
  },
});
