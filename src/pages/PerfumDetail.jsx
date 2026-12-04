import NoteList from "../components/NoteList"
import { Link } from "react-router";
import "./PerfumDetail.css"

export default function PerfumDetail({ perfume }) {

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