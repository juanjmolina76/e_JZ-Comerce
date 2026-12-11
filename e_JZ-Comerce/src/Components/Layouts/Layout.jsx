import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import { AbajoIcon, ArribaIcon } from "../../assets/icons/Iconos.jsx";
import estilo from "../Products/Productos.module.css"

//elimino el  children y lo reempazo por outlet
const Layout = () => {
  return (
    <div className={estilo.ContenedorGeneral}>
      <div >
      <p id="arriba"></p>
      </div>
        <Header/>
        <main>
          <a href="#abajo"><AbajoIcon/></a>

          
          <Outlet/>

        </main>
         
        <Footer/>
        <div >
        <a href="#arriba" >
          <ArribaIcon/></a>
          <p id="abajo"></p>
         </div>
    </div>
  );
};

export default Layout;