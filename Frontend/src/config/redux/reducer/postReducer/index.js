import { createSlice } from "@reduxjs/toolkit";
import { getAllPosts, createPost } from "../../action/postAction/index.js";

const initialState = {
  posts: [],
  postsLoading: false,
  postError: null,
};

const postSlice = createSlice({
  name: "posts",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      // Get all posts
      .addCase(getAllPosts.pending, (state) => {
        state.postsLoading = true;
        state.postError = null;
      })

      .addCase(getAllPosts.fulfilled, (state, action) => {
        state.postsLoading = false;

        // Adjust this if your API returns posts in another structure.
        state.posts = Array.isArray(action.payload)
          ? action.payload
          : action.payload.posts || [];
      })

      .addCase(getAllPosts.rejected, (state, action) => {
        state.postsLoading = false;
        state.postError = action.payload;
      })

      // Create post
      .addCase(createPost.pending, (state) => {
        state.postsLoading = true;
        state.postError = null;
      })

      .addCase(createPost.fulfilled, (state) => {
        state.postsLoading = false;
      })

      .addCase(createPost.rejected, (state, action) => {
        state.postsLoading = false;
        state.postError = action.payload;
      });
  },
});

export default postSlice.reducer;