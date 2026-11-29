import { usePaginacionSimple } from '../../hooks/usePaginacion.jsx';

/* COMPONENTE: solo dibuja lo que el hook le devuelve */
function ListadoSimple({ productos }) {
	const {
		paginaActual, 
        totalPaginas, 
        productosVisibles,
		puedeAnterior, 
        puedeSiguiente, 
        anterior, 
        siguiente
	} = usePaginacionSimple(productos, 4);

	return (
		<section>
			<h2>Productos nacionales</h2>
			<p>Página {paginaActual} de {totalPaginas}</p>

			<ul>
				{productosVisibles.map((producto) => (
					// key le dice a React cuál fila reutilizar: usá un ID, no el índice
					<li key={producto.id}>
						{producto.nombre} — ${producto.precio} · stock {producto.stock}
					</li>
				))}
			</ul>

			<button onClick={anterior} disabled={!puedeAnterior}>
				‹ Anterior
			</button>
			<button onClick={siguiente} disabled={!puedeSiguiente}>
				Siguiente ›
			</button>
		</section>
	);
}

export default ListadoSimple;
