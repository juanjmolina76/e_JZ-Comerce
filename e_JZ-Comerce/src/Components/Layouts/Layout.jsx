import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import { AbajoIcon } from "../../assets/icons/Iconos.jsx";
import estilo from "../Products/Productos.module.css"

//elimino el  children y lo reempazo por outlet
const Layout = () => {
  return (
    <div className={estilo.ContenedorGeneral}>
     
        <Header/>
        <main>
          <a href="#abajo"><AbajoIcon/></a>

          
          <Outlet/>

        </main>
         
        <Footer/>
        
    </div>
  );
};

export default Layout;