import { useState } from "react";
import { createContext } from "react";


export const LogContext = createContext()



export const CreateLogContext = ({children})=>{
    const[logs,setLogs] = useState([])


    return (
        <LogContext.Provider value={{logs,setLogs}}>
            {children}

        </LogContext.Provider>
    )


    
}