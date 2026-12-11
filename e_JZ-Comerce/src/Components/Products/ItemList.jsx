import Item from './Item';

import { usePaginacionSimple } from '../../hooks/usePaginacion';
import estilo from './ItemList.module.css'

const ItemList = ({productos}) => {
    const{
            paginaActual, 
            totalPaginas, 
            productosVisibles,
            puedeAnterior, 
            puedeSiguiente, 
            anterior, 
            siguiente
        } = usePaginacionSimple(productos, 4);
    
    return (
        <div className={estilo.contenedorListado}>
            <p>Página {paginaActual} de {totalPaginas}</p>
            
        <div className={estilo.listado}>   
            {productosVisibles.map(producto => (
                <Item key={producto.id} {...producto} />
            ))}
        </div> 
        <button onClick={anterior} disabled={!puedeAnterior}>
				‹ Anterior
			</button>
			<button onClick={siguiente} disabled={!puedeSiguiente}>
				Siguiente ›
			</button>
        </div> 

       
		
    )
}   

export default ItemList;