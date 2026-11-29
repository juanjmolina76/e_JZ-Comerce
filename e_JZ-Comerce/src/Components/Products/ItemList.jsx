import Item from './Item';
import ListadoSimple from '../Paginacion/Paginacion';
import { usePaginacionSimple } from '../../hooks/usePaginacion';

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
        <div>
            <p>Página {paginaActual} de {totalPaginas}</p>
        <div>   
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