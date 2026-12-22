import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const myContext = createContext();

export function Provide({ children }) {
  const [admin, setAdmin] = useState({ email: "", password: "" });
  const [login, setLogin] = useState(false);

  const [tenents, setTenents] = useState([]);

  const [payments, setPayments] = useState([]);

  const API = "https://6b1ea2447933f61bef1c2100.mockapi.io/PG-management";
  const paymentAPI ="https://6b1ea2447933f61bef1c2100.mockapi.io/Payments";

  async function getTenents() {
    try {
      const res = await axios.get(API);
      setTenents(res.data);
    } catch (error) {
      console.log("error in get data");
    }
  }

  async function addTenents(id) {
    try {
      await axios.post(API, id);

      getTenents();
    } catch (error) {
      console.log("error in add time");
    }
  }

  useEffect(() => {
    getTenents();
  }, []);

  async function edit(id, updateData) {
    try {
      await axios.put(`${API}/${id}`, updateData);

      getTenents();
    } catch (error) {
      console.log("update error");
      console.log("id", id);
      console.log("url", `${API}/${id}`);
    }
  }

  async function deleteData(id) {
    try {
      await axios.delete(`${API}/${id}`);
      getTenents();
      return true;
    } catch (error) {
      console.log("delete time error");
      return false;
    }
  }

  async function getpayments() {
    try {
      const res = await axios.get(paymentAPI);
      setPayments(res.data);
    } catch (error) {
      console.log("get payment error", error);
    }
  }

  async function addPayment(newpayment) {
    try {
      await axios.post(paymentAPI, newpayment);
      await getpayments();
      return true;
    } catch (error) {
      console.log("add payment error", error);
      return false;
    }
  }

  useEffect(() => {
    getTenents();
    getpayments();
  }, []);

  return (
    <>
      <myContext.Provider
        value={{
          login,
          setLogin,
          setAdmin,
          admin,
          tenents,
          getTenents,
          addTenents,
          deleteData,
          edit,
          payments,
          getTenents,
          addPayment,
        }}
      >
        {children}
      </myContext.Provider>
    </>
  );
}
