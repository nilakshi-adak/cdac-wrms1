import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'
import NotFound from '../pages/notfound/NotFound'
import ProtectedRoute from '../components/layout/ProtectedRoute'
import EmployeeDashboard from '../pages/employee/Dashboard'
import SubmitReport from '../pages/employee/SubmitReport'
import ViewMyReport from '../pages/employee/ViewMyReport'
import FLA_Dashboard from '../pages/fla/DashboardFLA'
import HR_Dashboard from '../pages/hr/DashboardHR'

export default function AppRouter(){
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="text-center mt-5">Loading...</div>}>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Employee */}
          <Route path="/employee">
            <Route index element={<ProtectedRoute role="EMPLOYEE"><EmployeeDashboard /></ProtectedRoute>} />
            <Route path="submit" element={<ProtectedRoute role="EMPLOYEE"><SubmitReport /></ProtectedRoute>} />
            <Route path="report/:id" element={<ProtectedRoute role="EMPLOYEE"><ViewMyReport /></ProtectedRoute>} />
          </Route>

          {/* FLA */}
          <Route path="/fla" element={<ProtectedRoute role="FLA"><FLA_Dashboard /></ProtectedRoute>} />

          {/* HR */}
          <Route path="/hr" element={<ProtectedRoute role="HR"><HR_Dashboard /></ProtectedRoute>} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
