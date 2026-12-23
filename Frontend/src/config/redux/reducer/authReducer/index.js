import  {createSlice}  from "@reduxjs/toolkit"
// import { loginUser, registerUser } from "../postAction"
import {loginUser,registerUser} from "../../action/authAction"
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
  }
})

export default authSlice.reducer