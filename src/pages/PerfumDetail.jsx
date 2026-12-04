import NoteList from "../components/NoteList";
import { Link } from "react-router";
import "./PerfumDetail.css";

import { useContext } from "react";
import { FavoriteContext } from "../context/FavoriteContext.js";
import corazonVacio from "../assets/icons/corazon-vacio.svg";
import corazonRelleno from "../assets/icons/corazon-relleno.svg";

export default function PerfumDetail({ perfume }) {

    const contexto = useContext(FavoriteContext);

    const isFavorite = contexto.isFavorite;
    const toggleFavorite = contexto.toggleFavorite;

    const favorito = isFavorite(perfume);

    return (
        <main className="perfume-detail">
            <Link to="/perfumes" className="back-link">
                ← Volver al catálogo
            </Link>

            <div className="perfume-info">

                <div className="perfume-image">
                    <img src={perfume.image} alt={perfume.name} />
                </div>

                <div className="perfume-description">
                    <h1>{perfume.name}</h1>

                    <p>{perfume.house}</p>

                    <p>{perfume.family}</p>

                    <p>{perfume.raw.description}</p>

                    <button
                        type="button"
                        className="perfume-detail__favorito"
                        onClick={() => toggleFavorite(perfume)}
                        aria-pressed={favorito}
                        aria-label={`${favorito ? 'Quitar' : 'Añadir'} ${perfume.name} ${favorito ? 'de' : 'a'} mi colección`}
                    >
                        <img src={favorito ? corazonRelleno : corazonVacio} alt="" width="44" height="44" />
                        <span>
                            {favorito ? "Quitar de la colección" : "Añadir a la colección"}
                        </span>
                    </button>
                </div>
            </div>

            <div className="perfume-notes">
                <NoteList title="Notas de salida" notes={perfume.raw.topNotes} />

                <NoteList title="Notas de corazón" notes={perfume.raw.heartNotes} />

                <NoteList title="Notas de fondo" notes={perfume.raw.baseNotes} />
            </div>
        </main>
    )
}