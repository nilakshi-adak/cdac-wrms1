import React from 'react'
import Navbar from '../../components/layout/Navbar'
import { useParams } from 'react-router-dom'

export default function ViewMyReport(){
  const { id } = useParams();
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h4>View Report #{id} (Demo)</h4>
        <p>This is a demo view. Integrate API call to fetch report details.</p>
      </div>
    </>
  )
}
