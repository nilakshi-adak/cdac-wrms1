import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'

export default function Register(){
  const [form, setForm] = useState({ employeeCode: '', fullName: '', email: '', password: '', teamId: '' })
  const navigate = useNavigate()

  const handle = (e) => {
    e.preventDefault();
    // Demo: redirect to login. In real app call /auth/register
    navigate('/login')
  }

  return (
    <>
      <Navbar />
      <div className="container container-max mt-5">
        <div className="card shadow">
          <div className="card-body">
            <h4 className="card-title">Register (Demo)</h4>
            <form onSubmit={handle}>
              <div className="mb-3">
                <label className="form-label">Employee Code</label>
                <input className="form-control" value={form.employeeCode} onChange={e=>setForm({...form, employeeCode: e.target.value})} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input className="form-control" value={form.fullName} onChange={e=>setForm({...form, fullName: e.target.value})} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input type="password" className="form-control" value={form.password} onChange={e=>setForm({...form, password: e.target.value})} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Team ID</label>
                <input className="form-control" value={form.teamId} onChange={e=>setForm({...form, teamId: e.target.value})} />
              </div>
              <button className="btn btn-success">Register</button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
