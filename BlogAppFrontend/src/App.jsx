import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Addblog from './components/AddBlog'
import Blogs from './components/Blogs'
import Login from './components/Login'
import Signup from './components/Signup'
import { Route, Routes } from 'react-router-dom'
import Main from './components/Main'
import PrivateRoutes from './components/PrivateRoutes'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
    <Route path='/' element={<Login/>}></Route>
    <Route path='/signup' element={<Signup/>}></Route>
  <Route element={<PrivateRoutes/>}>
    <Route path='/blogs' element={<Main child={<Blogs/>}/>}></Route>
    <Route path='/addblogs' element={<Main child={<Addblog/>}/>}></Route>
    </Route>
   </Routes>
    </>
  )
}

export default App
