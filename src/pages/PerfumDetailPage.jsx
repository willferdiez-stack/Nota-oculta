import { useLocation, useParams, Link } from "react-router";
import PerfumDetail from "./PerfumDetail.jsx";

export default function MostrarPerfume() {

    const parametros = useParams();
    const id = parametros.id;

    const location = useLocation();
    const perfumeEncontrado = location.state?.perfume;

    if (!perfumeEncontrado || String(perfumeEncontrado.id) !== id) {
        return (
            <main className="perfume-detail">
                <h1>Perfume no encontrado</h1>
                <Link to="/explorar" className="back-link">
                    ← Volver al catálogo
                </Link>
            </main>
        );
    }

    return (
        <PerfumDetail perfume={perfumeEncontrado} />
    );
}