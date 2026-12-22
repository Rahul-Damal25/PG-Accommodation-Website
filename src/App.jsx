import { useContext } from "react";
import "./App.css";
import Dashboard from "./components/Dashboard";
import Sign from "./pages/SignIn";
import { myContext } from "../Store/Store";
import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Tenents from "./pages/Tenents";
import Payment from "./pages/payment";


function App() {
  const { login } = useContext(myContext);

  return (
    <>
      <Routes>
        <Route path="/" element={login ? <Navigate to="/home" /> : <Sign />} />

        <Route path="/" element={login ? <Dashboard /> : <Navigate to="/" />}>
          <Route path="home" element={<Home />} />
           
           <Route path="/tenents" element= {<Tenents/>}/>
           <Route path="/payment" element={<Payment/> }/>
          


        </Route>
      </Routes>
    </>
  );
}

export default App;
