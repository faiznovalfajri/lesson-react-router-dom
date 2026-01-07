import React from 'react'
import { Link } from 'react-router-dom'

const NotFoundPage = () => {
  return (
     <div className='w-screen h-screen bg-green-500 flex flex-col items-center justify-center gap-5'>
        <h1 className='text-5xl text-white font-black'>404 </h1>
        <p className='text-white'>anda membuka halaman yang salah silahkan ke <Link to={`/`} className='cursor-pointer text-blue-500'>home page</Link></p>
    </div>
  )
}

export default NotFoundPage