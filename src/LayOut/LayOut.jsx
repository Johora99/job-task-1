import React from 'react'
import { Outlet } from 'react-router-dom'
import Footer from '../Components/Footer/Footer'

export default function LayOut() {
  return (
  <div className='w-full bg-gray-100 inter min-h-screen'>
      <div className='mx-w-[1600px] w-11/12 container mx-auto '>
      <Outlet />
      <Footer />
    </div>
  </div>
  )
}
