import './App.css'
import { store } from './config/redux/store'
import {Provider} from "react-redux"
import WelcomePage from "./pages/WelcomePage.jsx"
import {Route,Routes} from "react-router-dom"
import LoginPage from './pages/Authenticationpages/LoginPage.jsx'
import RegisterPage from './pages/Authenticationpages/RegisterPage.jsx'
function App() {
    return(
      <>
      <Provider store={store}>
        <Routes>
          <Route path='/' element={<WelcomePage />} />
          <Route path='/login' element={<LoginPage/>} />
          <Route path='/register' element={<RegisterPage />} />
        </Routes> 
      </Provider>
      </>
    )  

}

export default App
