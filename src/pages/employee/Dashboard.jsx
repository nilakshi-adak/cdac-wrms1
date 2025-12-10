import React from 'react'
import Navbar from '../../components/layout/Navbar'
import { Link } from 'react-router-dom'

export default function Dashboard(){
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h3>Employee Dashboard</h3>
        <div className="mt-3">
          <Link to="/employee/submit" className="btn btn-primary me-2">Submit Weekly Report</Link>
          <Link to="/employee" className="btn btn-secondary">My Reports</Link>
        </div>
      </div>
    </>
  )
}
