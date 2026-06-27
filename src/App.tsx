import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import WelcomePage from './Pages/WelcomePage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Registration from './Pages/forms/Registration'
import Login from './Pages/forms/Login'
import { Toaster } from 'sonner'
import Home from './Pages/Home'
import ProfilePage from './Pages/Profile'
import AddItem from './Pages/AddItem'
import Protected from './components/Protected'

function App() {


  return (
    <>
    
        
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<WelcomePage />} />

          <Route path="/register" element={<Registration />} />
          <Route path="/login" element={<Login />} />

          <Route path="/home" element={<Protected><Home/></Protected>} />
          <Route path="/profile" element={<Protected><ProfilePage/></Protected>} />
          <Route path="/add-item" element={<Protected><AddItem/></Protected>} />

            
        </Routes>
        
      </BrowserRouter>
<Toaster position='top-right'/>
    </>
  )
}

export default App
