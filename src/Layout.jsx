import { Outlet } from "react-router";
// import Navbar from "./components/Navbar";

function Layout() {
    return ( 
        <>
            <div className="wrapper">
                <div className="container">
                    <Outlet />
                    {/* <Navbar /> */}
                </div>
            </div>
        </>
     );
}

export default Layout;  