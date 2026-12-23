import './App.css'
import { store } from './config/redux/store'
import {Provider} from "react-redux"
function App() {
    return(
      <>
      <Provider store={store}>
         <h1>Hello</h1>
      </Provider>
      </>
    )  

}

export default App
