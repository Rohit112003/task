import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import WishList from './WishList'
import DropDown from './DropDown'
import CheckDropDown from './checkDropDown'

function App() {
  const [count, setCount] = useState(0)
  const countries = [
    "India",
    "United States",
    "Canada",
    "Brazil",
    "United Kingdom",
    "Germany",
    "France",
    "Japan",
    "Australia",
    "South Africa"
  ];

  return (
    <>
    <WishList location={countries}/>
    <DropDown/>
    <CheckDropDown/>
    
      
    </>
  )
}

export default App
