import { type } from "os";
import { useReducer } from "react";


const initialstate = 0

function countReducer(state,action){
    switch(action.type){
        case 'INCREMENT':
            return state+1;
        case 'DECREMENT':
            return state-1;
        case 'RESET':
            return 0;

        default:
            return state
    }
}



const shoppingCart = () => {

   const[count,dispatch]= useReducer(countReducer,initialstate)
  return (
    <div>
        <h2>count: {count}</h2>
        <button onClick={()=>dispatch({type:"INCREMENT"})}>+</button>
      
    </div>
  )
}

export default shoppingCart
