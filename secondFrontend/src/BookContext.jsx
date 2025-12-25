import { useState } from "react";
import { createContext } from "react";


export const BookContextFirst = createContext()

export const CreateBookContext = ({children})=>{
    const[books,setBooks] = useState([])

    const addBook = (val)=>{
        setBooks((prev)=> [...prev,val])
    }

    return (
        <BookContextFirst.Provider value={{books,setBooks}}>
            {children}
        </BookContextFirst.Provider>
    )
}