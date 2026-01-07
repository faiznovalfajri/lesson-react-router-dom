import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from './page/HomePage'
import NotFoundPage from './page/NotFoundPage'


const App = () => {
  return (
    <Routes>
      <Route path='/' element={<HomePage />} />
      {/* mengambil sisa yang ada di routes, jika tidak ada path yang cocok maka akan mengambil route bintang (*) */}
      <Route path='*' element={<NotFoundPage/>}/>
    </Routes>
  )
}

export default App