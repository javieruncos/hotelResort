import { useState } from 'react'
import "bootstrap-icons/font/bootstrap-icons.css";
import './App.css'
import Home from './pages/Home'
import MenuNav from './components/common/MenuNav';
import Footer from './components/common/Footer';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Detalle from './pages/Detalle';

function App() {
  
  return (
    <>
      <BrowserRouter>
        <div className="App">
          <MenuNav />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/detalle" element={<Detalle />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </>
  )
}

export default App
