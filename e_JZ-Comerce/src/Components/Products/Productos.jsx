import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config.js";
import ListadoSimple from "../Paginacion/Paginacion.jsx";
import estilo from "./Productos.module.css";

const Productos = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const productosRef = collection(db, "productos");
        const resp = await getDocs(productosRef);
        
        const listaProductos = resp.docs.map(doc => ({
          ...doc.data(),
          id: doc.id,
        }));

        setProductos(listaProductos);
      } catch (error) {
        console.error("Error al obtener productos de Firestore:", error);
      } finally {
        setCargando(false);
      }
    };

    obtenerProductos();
  }, []);

  if (cargando) return <p>Cargando productos...</p>;

  return (
    <div >
      <h1>Productos</h1>

      <div className={estilo.ContenedorListaProductos}>
        {productos.length === 0 ? (
          <p>No hay productos disponibles.</p>
        ) : (
          productos.map(prod => (
            <div key={prod.id} >
              {prod.imagen && (
                <img className={estilo.imagen}
                  src={prod.imagen}
                  alt={prod.nombre}
                  
                />
              )}
              <div >
              <h3>{prod.nombre}</h3>
              <p>Categoría: {prod.categoria}</p>
              <p>Precio: ${prod.precio}</p>
              <p>Stock: {prod.stock} unidades</p>
              <hr />
              </div>
            </div>
          ))
        )}
      </div>
<ListadoSimple productos={productos}
  />

    </div>




  );
};

export default Productos;
