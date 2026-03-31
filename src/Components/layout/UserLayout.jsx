import React from 'react'
import Navbar from '../user/nav'

const UserLayout = ({children}) => {
  return (
    <div>
      <Navbar />
      {children}
    </div>
  )
}

export default UserLayout