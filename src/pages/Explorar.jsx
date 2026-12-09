import PerfumCard from '../components/PerfumCard.jsx';
import PerfumFilter from '../components/PerfumFilter.jsx';
import Paginador from '../components/Paginador.jsx';
import useExplorarCatalogo from '../hooks/useExplorarCatalogo.js';
import './Explorar.css';

export default function Explorar() {
    const {
        busqueda,
        cambiarBusqueda,
        cambiarFamilia,
        error,
        familiaSeleccionada,
        familias,
        limpiarBusqueda,
        loading,
        paginaActual,
        paginasPaginador,
        perfumesFiltrados,
        perfumesPagina,
        setPaginaActual,
        totalPaginas,
    } = useExplorarCatalogo();

    return (
        <main className="perfume-detail explorar" aria-labelledby="explorar-titulo">
            <header className="explorar__cabecera">
                <p className="etiqueta">Catálogo olfativo</p>
                <h1 id="explorar-titulo" className="titulo-seccion">
                    Explorar perfumes
                </h1>
                <p className="texto-secundario">
                    Encuentra una fragancia por sensación, familia o nota.
                </p>
            </header>

            <PerfumFilter
                query={busqueda}
                onQueryChange={cambiarBusqueda}
                family={familiaSeleccionada}
                onFamilyChange={cambiarFamilia}
                families={familias}
                onClear={limpiarBusqueda}
            />

            {familias.length > 0 && (
                <div className="explorar__familias" aria-label="Filtrar por familia olfativa">
                    <button
                        type="button"
                        className={`explorar__chip ${familiaSeleccionada === '' ? 'explorar__chip--activo' : ''}`}
                        aria-pressed={familiaSeleccionada === ''}
                        onClick={() => cambiarFamilia('')}
                    >
                        Todas las familias
                    </button>
                    {familias.slice(0, 3).map((familia) => (
                        <button
                            key={familia}
                            type="button"
                            className={`explorar__chip ${familiaSeleccionada === familia ? 'explorar__chip--activo' : ''}`}
                            aria-pressed={familiaSeleccionada === familia}
                            onClick={() => cambiarFamilia(familia)}
                        >
                            {familia}
                        </button>
                    ))}
                </div>
            )}

            <p className="explorar__contador" aria-live="polite">
                {loading
                    ? 'Cargando fragancias...'
                    : `${perfumesFiltrados.length} ${perfumesFiltrados.length === 1 ? 'fragancia' : 'fragancias'} para descubrir`}
            </p>

            {error && <p className="explorar__mensaje" role="alert">{error}</p>}
            {!loading && !error && perfumesFiltrados.length === 0 && (
                <p className="explorar__mensaje">No se encontraron perfumes con esos filtros.</p>
            )}

            <div className="explorar__lista">
                {perfumesPagina.map((perfume) => (
                    <PerfumCard key={perfume.id} perfume={perfume} />
                ))}
            </div>

            <Paginador
                currentPage={paginaActual}
                pages={paginasPaginador}
                totalPages={totalPaginas}
                onPageChange={setPaginaActual}
            />
        </main>
    );
}
