import React from 'react'
import Navbar from '../../components/layout/Navbar'

export default function NotFound(){
  return (
    <>
      <Navbar />
      <div className="container mt-5 text-center">
        <h3>404 - Not Found</h3>
        <p>Page not found.</p>
      </div>
    </>
  )
}
