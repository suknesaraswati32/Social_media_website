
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
