import './App.css'
import WelcomePage from "./pages/WelcomePage.jsx"
import {Route,Routes} from "react-router-dom"
import LoginPage from './pages/Authenticationpages/LoginPage.jsx'
import RegisterPage from './pages/Authenticationpages/RegisterPage.jsx'
import HomePage from './pages/home/HomePage.jsx'
function App() {
    return(
      <>
        <Routes>
          <Route path='/' element={<WelcomePage />} />
          <Route path='/login' element={<LoginPage/>} />
          <Route path='/register' element={<RegisterPage />} />
          <Route path="/home" element={<HomePage />} />
        </Routes> 
      </>
    )  

}

export default App
