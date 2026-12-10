import { createContext, useState } from "react";


export const myContext = createContext()

export function Provide ({children}){

    const [admin,setAdmin] = useState({email : "" , password : ""})
    const [login,setLogin] = useState(false)

    return(
        <>
        <myContext.Provider value={{login,setLogin,setAdmin,admin}}>
            {children}
        </myContext.Provider>
        
        </>
    )
}