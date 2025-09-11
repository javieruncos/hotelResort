import { useState } from 'react'
import "bootstrap-icons/font/bootstrap-icons.css";
import './App.css'
import Home from './pages/Home'
import MenuNav from './components/common/MenuNav';
import Footer from './components/common/Footer';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Detalle from './pages/Detalle';
import Nosotros from './components/sections/home/Nosotros';
import Contacto from './pages/Contacto';

function App() {
  
  return (
    <>
      <BrowserRouter>
        <div className="App">
          <MenuNav />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/detalle" element={<Detalle />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/contacto" element={<Contacto />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </>
  )
}

export default App
