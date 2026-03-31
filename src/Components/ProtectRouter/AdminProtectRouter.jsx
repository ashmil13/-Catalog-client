import React from 'react'
import AdminLayout from '../layout/AdminLayout'
import { Outlet, Navigate } from 'react-router-dom'

const AdminProtectRouter = () => {
  const token = localStorage.getItem('token')

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  )
}

export default AdminProtectRouter
