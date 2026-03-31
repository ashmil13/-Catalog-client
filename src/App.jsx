import React from 'react'
import './index.css'
import DefultProtectedRouter from './Components/ProtectRouter/DefultProtectedRouter'
import AdminProtectRouter from './Components/ProtectRouter/AdminProtectRouter'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './Pages/user/Login'
import Signup from './Pages/user/Signup'
import Product from './Pages/user/Product'
import Adminproduct from './Pages/admin/AdminProduct'
import Profile from './Pages/admin/Profile'

function App() {
  return (
    <BrowserRouter>
     <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route element={<DefultProtectedRouter />}>
          <Route path="/" element={<Product />} />
        </Route>
        <Route element={<AdminProtectRouter />}>
          <Route path="/dashboard" element={<Adminproduct />} />
          <Route path="/adminproducts" element={<Adminproduct />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
     </Routes>
    </BrowserRouter>
  )
}

export default App
