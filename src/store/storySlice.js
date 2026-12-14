import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchStoryWithComments } from "../api/hnApi";

// The story page loads its own data, so a shared link or a refresh works
export const fetchStoryAsync = createAsyncThunk("story/fetchStory", async (id) =>
  fetchStoryWithComments(id)
);

const storySlice = createSlice({
  name: "story",
  initialState: {
    story: null,
    comments: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStoryAsync.pending, (state) => {
        state.status = "loading";
        state.error = null;
        state.story = null;
        state.comments = [];
      })
      .addCase(fetchStoryAsync.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.story = action.payload.story;
        state.comments = action.payload.comments;
      })
      .addCase(fetchStoryAsync.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default storySlice.reducer;
