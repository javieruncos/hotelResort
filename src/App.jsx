import { useState } from 'react'
import "bootstrap-icons/font/bootstrap-icons.css";
import './App.css'
import Home from './pages/Home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='App'>
       <Home></Home>
      </div>
    </>
  )
}

export default App
