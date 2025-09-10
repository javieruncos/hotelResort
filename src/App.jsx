import { useState } from 'react'
import "bootstrap-icons/font/bootstrap-icons.css";
import './App.css'
import Home from './pages/Home'
import MenuNav from './components/common/MenuNav';
import Footer from './components/common/Footer';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='App'>
        <MenuNav></MenuNav>
       <Home></Home>
       <Footer></Footer>
      </div>
    </>
  )
}

export default App
