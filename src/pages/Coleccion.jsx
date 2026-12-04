import { useContext } from 'react';
import { Link } from 'react-router';
import { FavoriteContext } from '../context/FavoriteContext.js';
import PerfumCard from '../components/PerfumCard.jsx';
import './Coleccion.css';

export default function Coleccion() {
    const { favorites } = useContext(FavoriteContext);
    const total = favorites.length;

    return (
        <main className="perfume-detail coleccion" aria-labelledby="coleccion-titulo">
            <header className="coleccion__cabecera">
                <p className="etiqueta">Tus favoritos</p>
                <h1 id="coleccion-titulo" className="titulo-seccion">
                    Mi colección
                </h1>
                <p className="texto-secundario">
                    {total === 0
                        ? 'Aún no has guardado ninguna fragancia.'
                        : `${total} ${total === 1 ? 'perfume guardado' : 'perfumes guardados'}`}
                </p>
            </header>

            {total === 0 ? (
                <div className="coleccion__vacio">
                    <p>Pulsa el corazón de un perfume para añadirlo aquí.</p>
                    <Link to="/explorar" className="boton boton--principal">
                        Explorar perfumes
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>
            ) : (
                <div className="coleccion__lista">
                    {favorites.map((perfume) => (
                        <PerfumCard key={perfume.id} perfume={perfume} />
                    ))}
                </div>
            )}
        </main>
    );
}