import { useState } from 'react';

/* ============================================================
	 CUSTOM HOOK: toda la lógica de paginación vive acá
	 ============================================================ */
export function usePaginacionSimple(items, porPagina = 4) {
	// Estado: cuando cambia, React vuelve a dibujar el componente.
	const [paginaActual, setPaginaActual] = useState(1);

	// 1. ¿Cuántas páginas hay? Math.ceil redondea hacia arriba.
	const totalPaginas = Math.max(1, Math.ceil(items.length / porPagina));

	// 2 y 3. Las páginas empiezan en 1, los arrays en 0: se resta 1.
	const inicio = (paginaActual - 1) * porPagina;
	const fin = inicio + porPagina; // slice NO incluye el índice "fin"
	const productosVisibles = items.slice(inicio, fin);

	// 4. Estos booleanos evitan ir a la página 0 o a la página 31.
	const puedeAnterior = paginaActual > 1;
	const puedeSiguiente = paginaActual < totalPaginas;

	function anterior() {
		setPaginaActual((p) => Math.max(1, p - 1));
	}

	function siguiente() {
		setPaginaActual((p) => Math.min(totalPaginas, p + 1));
	}

	function irAPagina(n) {
		if (n >= 1 && n <= totalPaginas) setPaginaActual(n);
	}

	// Devolvemos datos + funciones. El componente no calcula nada.
	return {
		paginaActual, 
        totalPaginas, 
        inicio, 
        fin, 
        productosVisibles,
		puedeAnterior, 
        puedeSiguiente, 
        anterior, 
        siguiente, 
        irAPagina
	};
}