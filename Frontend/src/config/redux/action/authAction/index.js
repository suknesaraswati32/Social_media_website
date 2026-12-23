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

export const registerUser=createAsyncThunk(
  "user/register",
  async(User,thunkAPI)=>{}
)