import React from 'react'
import Navbar from '../admin/Navbar'

const AdminLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      <div style={{ marginLeft: '250px', padding: '20px' }}>
        {children}
      </div>
    </>
  )
}

export default AdminLayout