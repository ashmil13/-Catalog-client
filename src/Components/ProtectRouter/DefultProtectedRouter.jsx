import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../user/nav.jsx'

const DefultProtectedRouter = () => {
  return (
    <div>
      <Navbar />
      <Outlet />
    </div>
  )
}

export default DefultProtectedRouter