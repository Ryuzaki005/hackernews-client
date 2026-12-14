import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchStories, searchStories } from '../api/hnApi';

// First page of a feed (top, new, ask, show)
export const fetchStoriesAsync = createAsyncThunk('posts/fetchStories', async (feed = 'top') =>
  fetchStories(feed)
);

// First page of a search
export const searchStoriesAsync = createAsyncThunk('posts/searchStories', async (query) =>
  searchStories(query)
);

// Next page, for infinite scroll
export const loadMoreAsync = createAsyncThunk(
  'posts/loadMore',
  async ({ feed, query, after }) => (query ? searchStories(query, after) : fetchStories(feed, after))
);

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    stories: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    loadingMore: false,
    error: null,
    afterPage: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    const startLoading = (state) => {
      state.status = 'loading';
      state.error = null;
      state.stories = [];
    };
    const setFirstPage = (state, action) => {
      state.status = 'succeeded';
      state.stories = action.payload.stories;
      state.afterPage = action.payload.after;
    };
    const setError = (state, action) => {
      state.status = 'failed';
      state.error = action.error.message;
    };

    builder
      .addCase(fetchStoriesAsync.pending, startLoading)
      .addCase(fetchStoriesAsync.fulfilled, setFirstPage)
      .addCase(fetchStoriesAsync.rejected, setError)
      .addCase(searchStoriesAsync.pending, startLoading)
      .addCase(searchStoriesAsync.fulfilled, setFirstPage)
      .addCase(searchStoriesAsync.rejected, setError)
      .addCase(loadMoreAsync.pending, (state) => {
        state.loadingMore = true;
      })
      .addCase(loadMoreAsync.fulfilled, (state, action) => {
        state.loadingMore = false;
        // Skip stories already shown: new items can shift Algolia pages
        const seen = new Set(state.stories.map((story) => story.id));
        state.stories.push(...action.payload.stories.filter((story) => !seen.has(story.id)));
        state.afterPage = action.payload.after;
      })
      .addCase(loadMoreAsync.rejected, (state, action) => {
        state.loadingMore = false;
        state.error = action.error.message;
      });
  },
});

export default postsSlice.reducer;
