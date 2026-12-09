import { useContext } from 'react';
import { Link } from 'react-router';
import { FavoriteContext } from '../context/FavoriteContext.js';
import corazonVacio from '../assets/icons/corazon-vacio.svg';
import corazonRelleno from '../assets/icons/corazon-relleno.svg';
import './PerfumCard.css';

function extraerNombresNotas(lista) {
    if (!Array.isArray(lista)) return [];
    return lista
        .map((nota) => typeof nota === 'string' ? nota : nota?.name)
        .filter(Boolean);
}

export default function PerfumCard({ perfume, onDiscover }) {
    const { isFavorite, toggleFavorite } = useContext(FavoriteContext);
    const favorito = isFavorite(perfume);
    const detalleTo = `/perfumes/${encodeURIComponent(String(perfume.id))}`;
    const raw = perfume.raw ?? {};
    const notas = [...new Set([
        ...extraerNombresNotas(raw.notes),
        ...extraerNombresNotas(raw.topNotes || raw.pyramid?.top || raw.notes_top || raw.top),
        ...extraerNombresNotas(raw.middleNotes || raw.heartNotes || raw.pyramid?.heart || raw.notes_middle),
        ...extraerNombresNotas(raw.baseNotes || raw.pyramid?.base || raw.notes_base || raw.base),
    ])].slice(0, 2);

    return (
        <article className="perfume-card">
            <div className="perfume-card__imagen">
                <Link
                    className="perfume-card__imagen-enlace"
                    to={detalleTo}
                    state={{ perfume }}
                    aria-label={`Ver detalle de ${perfume.name}`}
                >
                    {perfume.image ? (
                        <img
                            src={perfume.image}
                            alt=""
                            className="perfume-card__foto"
                            loading="lazy"
                        />
                    ) : (
                        <span className="perfume-card__sin-imagen">Imagen no disponible</span>
                    )}
                </Link>
                <button
                    type="button"
                    className="perfume-card__favorito"
                    onClick={() => toggleFavorite(perfume)}
                    aria-pressed={favorito}
                    aria-label={`${favorito ? 'Quitar' : 'Añadir'} ${perfume.name} ${favorito ? 'de' : 'a'} mi colección`}
                >
                    <img src={favorito ? corazonRelleno : corazonVacio} alt="" width="44" height="44" />
                </button>
            </div>

            <div className="perfume-card__contenido">
                <p className="perfume-card__marca">{perfume.house}</p>
                <h3 className="perfume-card__titulo">{perfume.name}</h3>
                <ul className="perfume-card__notas" aria-label="Notas olfativas">
                    {notas.map((nota) => <li key={nota}>{nota}</li>)}
                </ul>
                {perfume.family && <p className="perfume-card__familia">{perfume.family}</p>}

                {onDiscover ? (
                    <button
                        type="button"
                        className="perfume-card__detalle"
                        onClick={() => onDiscover(perfume)}
                    >
                        Descubrir perfume
                    </button>
                ) : (
                    <Link
                        className="perfume-card__detalle"
                        to={detalleTo}
                        state={{ perfume }}
                    >
                        Descubrir perfume
                    </Link>
                )}
            </div>
        </article>
    );
}
