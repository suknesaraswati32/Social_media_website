import  {createSlice}  from "@reduxjs/toolkit"
// import { loginUser, registerUser } from "../postAction"
import {loginUser,registerUser,googleLoginUser} from "../../action/authAction"
const initialState={
  user:[],
  isError:false,
  isSuccess:false,
  isLoading:false,
  loggedin:false,
  message:"",
  profilefetched:false,
  connections:[],
  connectionRequest:[]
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
.addCase(getAboutUser.fulfilled,(state,action)=>{
   state.isLoading=false;
   state.isError=false;
   state.profilefetched=true;
   state.user=action.payload.profile
   state.connections=action.payload.connections
   state.connectionRequest=action.payload.connectionRequest
})
  }
})

export default authSlice.reducer