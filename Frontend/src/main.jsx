import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from "@react-oauth/google";
import { store } from './config/redux/store'
import {Provider} from "react-redux"
import './index.css'
import App from './App.jsx'
createRoot(document.getElementById('root')).render(
    <GoogleOAuthProvider
  clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}
>
  <Provider store={store}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </Provider>
</GoogleOAuthProvider>
  
)
