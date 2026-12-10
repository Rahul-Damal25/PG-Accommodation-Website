
import {  NavLink, useNavigate,} from "react-router-dom";

import "../components/Sidebar.css"
import { useContext } from "react";
import { myContext } from "../../Store/Store";
import { FaHome } from "react-icons/fa";


function Sidebar(){

         const {setLogin}= useContext(myContext)

    const navigate = useNavigate()

    function logout(){
        setLogin(false)
    navigate("/")
    }

    return(
        <>

        <div className="sidebar">

            
            <div className="admin-profile">
                
               
              
              <h3 style={{height:'2rem'}}> <FaHome style={{marginRight:'10px',fontSize:'2rem'}}/>StaySafe PG</h3>
              
            </div>

             <div className="sidebar-menu">

                <NavLink >Home</NavLink>
                <NavLink >Rooms </NavLink>
                <NavLink >Tenants</NavLink>
                 <NavLink>Features</NavLink>
                <NavLink > Payment</NavLink>
                <NavLink > Contact</NavLink>
                <NavLink > Complaints</NavLink>

            </div>

              <button className="button" onClick={logout}>Settings</button>
              <button className="button">Logout</button>
              





        </div>
        
        </>
    )
}
export default Sidebar