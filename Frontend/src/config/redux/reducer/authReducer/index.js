import  {createSlice}  from "@reduxjs/toolkit"
import {loginUser,registerUser,googleLoginUser,getAboutUser,getAllUsers} from "../../action/authAction"
import { getAllPosts } from "../../action/postAction/index.js";
const initialState={
  user:undefined,
  isError:false,
  isSuccess:false,
  isLoading:false,
  loggedin:false,
  message:"",
  profileFetched:false,
  connections:[],
  connectionRequest:[],
  all_users:[],
  all_profiles_fetching:false
}

const authSlice=createSlice({
  name:"auth",
  initialState,
  reducers:{
    reset:()=> initialState,
    handleloginUser:(state)=>{
      state.message="hello"
    }
  },
  extraReducers:(builder)=>{
    builder.addCase(loginUser.pending,(state)=>{
      state.isLoading=true
      state.message="knocking the door ...."
    })
    .addCase(loginUser.fulfilled,(state,action)=>{
      state.isLoading=false
      state.isError=false
      state.isSuccess=true
      state.loggedin=true
      state.message="login is Successfull"
    })
    .addCase(loginUser.rejected,(state,action)=>{
      state.isLoading=false
      state.isError=true
      state.message=action.payload
    })
    .addCase(registerUser.pending,(state)=>{
      state.isLoading=true
      state.message='Registring you'
    })
    .addCase(registerUser.fulfilled,(state,action)=>{
      state.isLoading=false;
      state.isError=false;
      state.isSuccess=true;
      state.loggedin=true;
      state.message="Registration is Successfull"
    })
    .addCase(registerUser.rejected,(state,action)=>{
      state.isLoading=false;
      state.isError=true;
      state.message=action.payload
    })
    .addCase(googleLoginUser.pending, (state) => {
  state.isLoading = true;
  state.isError = false;
})

.addCase(googleLoginUser.fulfilled, (state, action) => {
  state.isLoading = false;
  state.isError = false;
  state.isSuccess = true;
  state.loggedin = true;
  state.user = action.payload.user;
  state.message = "Google login successful";
})

.addCase(googleLoginUser.rejected, (state, action) => {
  state.isLoading = false;
  state.isError = true;
  state.message =
    action.payload?.message || "Google login failed";
})
 .addCase(getAboutUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.profileFetched = true;
        state.user = action.payload.user;

        state.connections = action.payload.connections || [];
        state.connectionRequest =
          action.payload.connectionRequest || [];
      })
      .addCase(getAboutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message =
          action.payload?.message || "Profile fetch failed";
      })
      .addCase(getAllUsers.pending, (state) => {
        state.all_users_fetched = false;
      })
      .addCase(getAllUsers.fulfilled, (state, action) => {
        state.all_users_fetched = true;
        state.all_users = action.payload.profiles || [];
      })
      .addCase(getAllUsers.rejected, (state) => {
        state.all_users_fetched = false;
      })
      .addCase(getAllPosts.pending, (state) => {
        state.postsLoading = true;
      })
      .addCase(getAllPosts.fulfilled, (state, action) => {
        state.postsLoading = false;
        state.posts = action.payload.posts || [];
      })
      .addCase(getAllPosts.rejected, (state, action) => {
        state.postsLoading = false;
        state.isError = true;
        state.message =
          action.payload?.message || "Unable to load posts";
      });
  }
})

export const { reset, handleloginUser } = authSlice.actions;

export default authSlice.reducer;