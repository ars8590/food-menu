import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/footer.jsx";

 
 function UserLayout() {
   return (
     <>
     <Header/>
     <Outlet/>
     <Footer/>
     </>
   )
 
 
 }
 
 export default UserLayout;