import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home1 from './screens/home1'
import Blog from './screens/blog'
import Contact from './screens/contact'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function App() {
 

  return (
    <>
      <BrowserRouter>
                <Routes>
                    <Route path='/' element={<Home1 />} />
                    <Route path='/blog' element={<Blog />} />
                    <Route path='/contact' element={<Contact />} />
                </Routes>

            </BrowserRouter>
    </>
  )
}

export default App
