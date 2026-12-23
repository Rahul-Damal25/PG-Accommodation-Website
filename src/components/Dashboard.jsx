import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import "../App.css"




function Dashboard(){
   return(
    <>
    <div className="dashboard-layout">
        <Sidebar/>

        <div className="dashboard-content">
            <Outlet/>
        </div>
    </div>
    </>
   )
}
export default Dashboard;