import { useState } from 'react'
import './App.css'
import Signup from './components/Signup'
import Login from "./components/Login";
import { Routes, Route } from "react-router-dom";
import Landing from './components/Landing';
import Seat from "./components/Seat";
import Generate from "./components/Generate";


function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/Landing" element={<Landing />} />
      <Route path="/seat" element={<Seat />} />
       <Route path="/generate" element={<Generate />} />

    </Routes>
  )
}

export default App
