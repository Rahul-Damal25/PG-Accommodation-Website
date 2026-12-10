import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";




function Dashboard(){
   return(
    <>
    <div style={{display:'flex',minHeight:'100vh',minWidth:'100vw',background:'pink'}}>
        <Sidebar/>

        <div style={{flex:'1',minWidth:'0',background:'yellow'}}>
            <Outlet/>
        </div>
    </div>
    </>
   )
}
export default Dashboard;