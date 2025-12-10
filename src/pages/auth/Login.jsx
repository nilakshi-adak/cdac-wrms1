import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import Navbar from '../../components/layout/Navbar'

export default function Login(){
  const [employeeCode, setEmployeeCode] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handle = (e) => {
    e.preventDefault();
    // Demo: accept any credentials and store a demo user
    const demoUser = { id: 1, employeeCode, fullName: 'Demo User', role: 'EMPLOYEE', teamId: 1 }
    login(demoUser, 'demo-token')
    navigate('/employee')
  }

  return (
    <>
      <Navbar />
      <div className="container container-max mt-5">
        <div className="card shadow">
          <div className="card-body">
            <h4 className="card-title">Login</h4>
            <form onSubmit={handle}>
              <div className="mb-3">
                <label className="form-label">Employee Code or Email</label>
                <input className="form-control" value={employeeCode} onChange={e=>setEmployeeCode(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} required />
              </div>
              <button className="btn btn-primary">Login</button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
