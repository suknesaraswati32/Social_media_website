
import { createAsyncThunk } from "@reduxjs/toolkit";
import { clientServer } from "../../../index.js";

export const getAllPosts = createAsyncThunk(
  "posts/getAllPosts",
  async (_, thunkAPI) => {
    try {
      const response = await clientServer.get("/posts");
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || {
          message: "Unable to fetch posts"
        }
      );
    }
  }
);


export const createPost = createAsyncThunk(
  "posts/createPost",
  async (userData, thunkAPI) => {
    const { file, body } = userData;

    try {
      const formData = new FormData();

      formData.append("token", localStorage.getItem("token"));
      formData.append("body", body);

      if (file) {
        formData.append("media", file);
      }

      const response = await clientServer.post("/post", formData);

      return response.data;

    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || {
          message: "Post not uploaded"
        }
      );
    }
  }
);


export const deletePost = createAsyncThunk(
  "posts/deletePost",
  async (post_id, thunkAPI) => {
    try {
      const response = await clientServer.delete("/delete_post", {
        data: {
          token: localStorage.getItem("token"),
          post_id: post_id
        }
      });

      return response.data;

    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || {
          message: "Unable to delete post"
        }
      );
    }
  }
);

export const incrementPostLike = createAsyncThunk(
  "posts/incrementPostLike",
  async (post_id, thunkAPI) => {
    try {
      const response = await clientServer.post("/increment_likes", {
        post_id,
        token: localStorage.getItem("token")
      });

      return response.data;

    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Unable to like post"
      );
    }
  }
);

export const getPostComments = createAsyncThunk(
  "posts/getPostComments",
  async (post_id, thunkAPI) => {
    try {
      const response = await clientServer.post(
        "/get_comments_by_post",
        { post_id }
      );

      return {
        post_id,
        comments: response.data.comments
      };

    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Unable to fetch comments"
      );
    }
  }
);


export const addComment = createAsyncThunk(
  "posts/addComment",
  async ({ post_id, commentBody }, thunkAPI) => {
    try {
      const response = await clientServer.post("/comment", {
        token: localStorage.getItem("token"),
        post_id,
        commentBody
      });

      return {
        post_id,
        comment: response.data.comment
      };

    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Unable to add comment"
      );
    }
  }
);