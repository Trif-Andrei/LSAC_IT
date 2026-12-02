
import { useState } from 'react'
import './App.css'

import Navbar from './utils/Navbar.jsx'
import SignUpPage from './pages/sign_up/SignUp.jsx'
import HomePage from './pages/homepage/HomePage.jsx'
import SignInPage from './pages/Sign_in/Sign-in.jsx'
import ForgotPass from './pages/Sign_in/Forgot-password.jsx'
import Profile from './pages/Profile/ProfilePage.jsx'
import Adaugare_Vlog from './pages/Adaugare_Vlog/Adaugare_Vlog.jsx'

function App() {

  return (
    <div className="container">

      <Navbar />

      <Profile />

    </div>
  )
}

export default App
