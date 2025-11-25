import React from 'react'
import Navbar from './component/Navbar'
import { Outlet } from 'react-router-dom'

function MainPage() {
  return (
    <>
    <div className='min-h-screen min-w-screen bg-white'>
         <div>
            <Navbar></Navbar>
         </div>
         <main className=''>
          <Outlet />
         </main>
     </div>
        </>
  )
}

export default MainPage