import './Destacados.css';
import PerfumCard from './PerfumCard.jsx';

function Destacados({ perfumes = [], loading, error, onDiscoverPerfume }) {
    return (
        <section id="destacados" className="destacados">
            <div className="destacados__cabecera">
                <div>
                    <h2 className="titulo-seccion">Perfumes destacados</h2>
                    <p className="texto-secundario">
                        Cuatro perfiles para descubrir a tu ritmo.
                    </p>
                </div>

                <button type="button" className="boton boton--secundario">
                    Ver catálogo
                </button>
            </div>

            {loading && <p role="status">Cargando perfumes...</p>}

            {error && <p role="alert">{error}</p>}

            {!loading && !error && perfumes.length === 0 && (
                <p>No hay perfumes destacados disponibles.</p>
            )}
            
            <div className="destacados__lista">
                {perfumes.slice(0, 4).map((perfume) => (
                    <PerfumCard
                        key={perfume.id}
                        perfume={perfume}
                        onDiscover={onDiscoverPerfume}
                    />
                ))}
            </div>
        </section>
    );
}

export default Destacados;
