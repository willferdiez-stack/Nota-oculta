import './Destacados.css';
import PerfumCard from './PerfumCard.jsx';

function Destacados({ perfumes = [] }) {
    return (
        <section id="destacados" className="destacados">
            <div className="destacados__cabecera">
                <div>
                    <p className="etiqueta">Selección editorial</p>
                    <h2 className="titulo-seccion">Perfumes destacados</h2>
                    <p className="texto-secundario">
                        Cuatro perfiles para descubrir a tu ritmo.
                    </p>
                </div>

                <button type="button" className="boton boton--secundario">
                    Ver catálogo
                </button>
            </div>
            <div className="destacados__lista">
                {perfumes.slice(0, 4).map((perfume) => (
                    <PerfumCard key={perfume.id} perfume={perfume} />
                ))}
            </div>
        </section>
    );
}

export default Destacados;