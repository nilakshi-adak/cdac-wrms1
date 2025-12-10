import React from 'react'
import { useAuth } from '../../hooks/useAuth'

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
      <div className="container">
        <a className="navbar-brand" href="/">Weekly Reports</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div id="navMenu" className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            {user ? (
              <>
                <li className="nav-item"><span className="nav-link">Hi, {user.fullName}</span></li>
                <li className="nav-item"><button className="btn btn-sm btn-light" onClick={logout}>Logout</button></li>
              </>
            ) : (
              <>
                <li className="nav-item"><a className="nav-link" href="/login">Login</a></li>
                <li className="nav-item"><a className="nav-link" href="/register">Register</a></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}
