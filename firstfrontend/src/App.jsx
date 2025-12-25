import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useRef } from 'react'
import ThemeSwitcher from './ThemeSwitcher'
import WishList from './WishList'

function App() {
  // const [count, setCount] = useState(0)
  // const [value,setValue] = useState("")
  const [locations, setLoactions] = useState([])
  // const [data,setData] = useState([])
  // const inputref = useRef(null)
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
  useEffect(() => {
    setLoactions(countries)
  }, [])

  function addLocation(newLocation){
    setLoactions((prev)=> [...prev,newLocation])

  }
  function removeLocation(location){
    setLoactions((prev)=> prev.filter((loc)=> loc!==location))
  }

  // useEffect(()=>{
  //   fetch('https://jsonplaceholder.typicode.com/posts')
  //   .then((res)=> res.json())
  //   .then((data)=> setData(data))
  // },[])

  // useEffect(()=>{
  //   inputref.current.focus()
  // })


  return (
    <>
    
      {/* <ThemeSwitcher/>
     
     <p>you clicked{count} times </p>
     <button onClick={()=> setCount(count+1)}>Incremement</button>


     <div>
      <input type="text"
       placeholder='Type something'
       value={ value}
       onChange={(e)=>setValue(e.target.value)}
       ref={inputref}
       />


       <p>you typed: <strong>{value}</strong></p>


       {data.map((post)=>(
        <li key={post.id}>{post.title}</li>
       ))}
     </div> */}
      <WishList country={locations} addLocation = {addLocation} removeLocation= {removeLocation} />
    </>
  )
}

export default App
