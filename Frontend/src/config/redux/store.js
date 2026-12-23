import {configureStore} from "@reduxjs/toolkit"
import authReducer from "./reducer/authReducer"

export const store=configureStore({
  reducer:{
    auth:authReducer
  }
})

// steps for state management
// submit Action
// handle action in its reducer
// register Here->reducer
