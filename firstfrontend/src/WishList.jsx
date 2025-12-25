// import { count } from 'console'
import React, { useEffect, useState } from 'react'

const WishList = ({country,addLocation,removeLocation}) => {
    const[locationSomething,setAddLocation] = useState("")
    const[removeLoactionValue,setRemoveLocation] = useState("")
    // console.log(country[0])
    useEffect(()=>{
        console.log("add locations")
        
        
    },[locationSomething])
   const handleButton = ()=>{
        addLocation(locationSomething)
   }
   
const handleDeleteButton = ()=>{
    removeLocation(removeLoactionValue)
}
  return (
    <div>
        {country.map((count)=>(
            <h1 key={count}>{count}</h1>
        ))}
        <input type="text"
         placeholder='add location'
         value={locationSomething}
         onChange={(e)=> setAddLocation(e.target.value)}
         />
         <p> type value {locationSomething}</p>

         <button onClick={handleButton}>button</button>


         <input type="text"
         placeholder='remove location'
         value = {removeLoactionValue}
         onChange={(e)=> setRemoveLocation(e.target.value)}

         />
         <p> value somethinng {removeLoactionValue}</p>


         <button onClick={handleDeleteButton}>Delete Location</button>
      
    </div>
  )
}

export default WishList
