import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useBookHook } from './BookHook'
import BookComponent from './BookComponent'

function App() {
  const [count, setCount] = useState(0)


  return (
    <>
    <BookComponent/>

      
    </>
  )
}

export default App
