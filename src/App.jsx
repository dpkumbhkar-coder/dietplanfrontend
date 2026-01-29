import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ButtonAppBar from './components/Navbar'
import {BrowserRouter , Routes , Route} from "react-router-dom"
import Login from './components/Login'
import Signup from './components/Signup'
import Dietform from './components/DietForm'
import ResetPassword from './components/Resetpassword'
import Forgetpassword from './components/Forgetpassword'
function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <ButtonAppBar />
     <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path='/deitform' element={<Dietform />} />
      <Route path='/forgetpassword' element={<Forgetpassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />

     </Routes>
    </BrowserRouter>
  )
}

export default App
