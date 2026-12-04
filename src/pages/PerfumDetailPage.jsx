import { useLocation, useParams } from "react-router";
import perfumes from "../data/perfumesPrueba.js";
import PerfumDetail from "./PerfumDetail.jsx";

export default function MostrarPerfume() {
    const { id } = useParams();
    const location = useLocation();
    const perfumeDesdeTarjeta = location.state?.perfume;

    const perfumeEncontrado = perfumeDesdeTarjeta
        && String(perfumeDesdeTarjeta.id) === id
        ? perfumeDesdeTarjeta
        : perfumes.find((perfume) => String(perfume.id) === id);

    if (perfumeEncontrado === undefined) {
        return <h1>Perfume no encontrado</h1>
    }

    return (
        <PerfumDetail perfume={perfumeEncontrado} />
    )
}