import { useState } from 'react'
import ProgressBar from './progressBar';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <ProgressBar/>
  )
}

export default App
