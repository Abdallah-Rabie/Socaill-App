import { useEffect } from "react";
import { createContext, useState } from "react";

export const UserContext = createContext();

export default function UserContextProvider({children}){

  useEffect(() => {
    
  
  if(localStorage.getItem('userToken')){
    setToken(localStorage.getItem('userToken'))
  }

  }, [])
  

  let [token, setToken] = useState(null);

  return <UserContext.Provider value={{token, setToken}}>
      {children}
    </UserContext.Provider>
  
}
