import { createSlice } from "@reduxjs/toolkit";
import { getAllPosts, createPost,incrementPostLike,  getPostComments, addComment } from "../../action/postAction/index.js";
const initialState = {
  posts: [],
  postsLoading: false,
  postError: null,
  commentsByPost: {},
  commentsLoadingByPost: {},
  commentError: null
};

const postSlice = createSlice({
  name: "posts",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(getAllPosts.pending, (state) => {
        state.postsLoading = true;
        state.postError = null;
      })

      .addCase(getAllPosts.fulfilled, (state, action) => {
        state.postsLoading = false;
        state.posts = Array.isArray(action.payload)
          ? action.payload
          : action.payload.posts || [];
      })

      .addCase(getAllPosts.rejected, (state, action) => {
        state.postsLoading = false;
        state.postError = action.payload;
      })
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
      })
      .addCase(incrementPostLike.fulfilled, (state, action) => {
      const { post_id, likes, liked } = action.payload;

      const post = state.posts.find(
      (post) => post._id === post_id
      );

     if (post) {
        post.likes = likes;
        post.liked = liked;
      }
    })
    .addCase(getPostComments.pending, (state, action) => {
          const postId = action.meta.arg;

          state.commentsLoadingByPost[postId] = true;
          state.commentError = null;
 })

        .addCase(getPostComments.fulfilled, (state, action) => {
          const { post_id, comments } = action.payload;

          state.commentsByPost[post_id] = comments;
          state.commentsLoadingByPost[post_id] = false;
        })

        .addCase(getPostComments.rejected, (state, action) => {
          const postId = action.meta.arg;

          state.commentsLoadingByPost[postId] = false;
          state.commentError = action.payload;
        })

        .addCase(addComment.fulfilled, (state, action) => {
          const { post_id, comment } = action.payload;

          if (!state.commentsByPost[post_id]) {
            state.commentsByPost[post_id] = [];
          }

          state.commentsByPost[post_id].unshift(comment);
        });
      },
  });

export default postSlice.reducer;