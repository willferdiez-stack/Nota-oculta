import { useEffect, useMemo, useState } from 'react';
import { fetchAllPerfumes, PERFUMES_POR_PAGINA } from '../services/apiService.js';

export default function useExplorarCatalogo() {
    const [perfumes, setPerfumes] = useState([]);
    const [busqueda, setBusqueda] = useState('');
    const [familiaSeleccionada, setFamiliaSeleccionada] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [paginaActual, setPaginaActual] = useState(1);

    useEffect(() => {
        const controller = new AbortController();

        async function cargarPerfumes() {
            const result = await fetchAllPerfumes(controller.signal);

            if (controller.signal.aborted) return;

            if (result.error) {
                setError(result.error.message);
            } else {
                setPerfumes(result.data);
            }

            setLoading(false);
        }

        cargarPerfumes();

        return () => controller.abort();
    }, []);

    const familias = useMemo(
        () => [...new Set(perfumes.map((perfume) => perfume.family).filter(Boolean))]
            .sort((a, b) => a.localeCompare(b, 'es')),
        [perfumes]
    );
    const perfumesFiltrados = useMemo(() => {
        const consulta = busqueda.trim().toLocaleLowerCase();

        return perfumes.filter((perfume) => {
            const textoPerfume = [
                perfume.name,
                perfume.house,
                perfume.family,
                perfume.perfumers,
                JSON.stringify(perfume.raw ?? {}),
            ].join(' ').toLocaleLowerCase();

            return textoPerfume.includes(consulta)
                && (!familiaSeleccionada || perfume.family === familiaSeleccionada);
        });
    }, [busqueda, familiaSeleccionada, perfumes]);

    const totalPaginas = Math.ceil(perfumesFiltrados.length / PERFUMES_POR_PAGINA);
    const paginaVisible = Math.min(paginaActual, Math.max(totalPaginas, 1));
    const inicioPagina = (paginaVisible - 1) * PERFUMES_POR_PAGINA;
    const perfumesPagina = perfumesFiltrados.slice(
        inicioPagina,
        inicioPagina + PERFUMES_POR_PAGINA
    );
    const primeraPaginaPaginador = Math.max(
        1,
        Math.min(paginaVisible - 2, totalPaginas - 4)
    );
    const paginasPaginador = Array.from(
        { length: Math.min(totalPaginas, 5) },
        (_, index) => primeraPaginaPaginador + index
    );

    function limpiarBusqueda() {
        setBusqueda('');
        setFamiliaSeleccionada('');
        setPaginaActual(1);
    }

    function cambiarBusqueda(valor) {
        setBusqueda(valor);
        setPaginaActual(1);
    }

    function cambiarFamilia(familia) {
        setFamiliaSeleccionada(familia);
        setPaginaActual(1);
    }

    return {
        busqueda,
        cambiarBusqueda,
        cambiarFamilia,
        error,
        familiaSeleccionada,
        familias,
        limpiarBusqueda,
        loading,
        paginaActual: paginaVisible,
        paginasPaginador,
        perfumesFiltrados,
        perfumesPagina,
        setPaginaActual,
        totalPaginas,
    };
}
