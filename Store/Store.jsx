import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const myContext = createContext();

export function Provide({ children }) {
  const [admin, setAdmin] = useState({ email: "", password: "" });
  const [login, setLogin] = useState(false);

  const [tenents, setTenents] = useState([]);

  const API = "https://6b1ea2447933f61bef1c2100.mockapi.io/PG-management";

  async function getTenents() {
    try {
      const res = await axios.get(API);
      setTenents(res.data);
    } catch (error) {
      console.log("error in get data");
    }
  }

  async function addTenents(id){
    try {
        await axios.post(API,id)

        getTenents()

    } catch (error) {
        console.log("error in add time")
    }
  }

  useEffect(()=>{
    getTenents()
  },[])

  return (
    <>
      <myContext.Provider value={{ login, setLogin, setAdmin, admin,tenents,getTenents,addTenents }}>
        {children}
      </myContext.Provider>
    </>
  );
}
