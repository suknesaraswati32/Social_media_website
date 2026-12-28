import {createAsyncThunk} from "@reduxjs/toolkit"
import { clientServer } from "../../../index.js";
export const loginUser=createAsyncThunk(
  "user/login",
  async (User,thunkAPI)=>{
    try{
      const response =await clientServer.post("/login",{
        email:User.email,
        password:User.password
      })
      if(response.data.token){
        localStorage.setItem("token",response.data.token)
      }else{
        return thunkAPI.rejectWithValue({
          message:"token not provided"
        })
      }
     return thunkAPI.fulfillWithValue(response.data.token)

    }catch(err){
       return thunkAPI.rejectWithValue(err.response.data)
    }
  }
)


export const registerUser = createAsyncThunk(
  "user/register",
  async (User, thunkAPI) => {
    try {
      const response = await clientServer.post("/register", {
        username: User.username,
        password: User.password,
        email: User.email,
        name: User.name
      });

      return response.data;

    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || {
          message: "Registration failed. Please try again."
        }
      );
    }
  }
);

export const googleLoginUser = createAsyncThunk(
  "user/googleLogin",
  async (credential, thunkAPI) => {
    try {
      const response = await clientServer.post("/google-login", {
        credential: credential
      });

      if (!response.data.token) {
        return thunkAPI.rejectWithValue({
          message: "Token not received"
        });
      }

      localStorage.setItem("token", response.data.token);

      return response.data;

    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || {
          message: "Google login failed"
        }
      );
    }
  }
);

export const getAboutUser = createAsyncThunk(
  "user/getAboutUser",
  async ({ token }, thunkAPI) => {
    try {
      const response = await clientServer.get(
        "/get_user_and_profile",
        {
          params: { token }
        }
      );

      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || {
          message: "Unable to fetch user profile"
        }
      );
    }
  }
);

export const getAllUsers = createAsyncThunk(
  "user/getAllUsers",
  async (_, thunkAPI) => {
    try {
      const response = await clientServer.get(
        "/user/get_all_users"
      );

      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || {
          message: "Unable to fetch users"
        }
      );
    }
  }
);