import { useParams } from "react-router";
import perfumes from "../data/perfumesPrueba.js";
import PerfumDetail from "./PerfumDetail.jsx";

export default function MostrarPerfume() {

    // Obtenemos el ID de la URL
    const parametros = useParams();
    const id = parametros.id;

    // Buscamos el perfume correspondiente
    const perfumeEncontrado = perfumes.find(function (perfume) {
        return perfume.id === Number(id);
    });

    // Comprobamos si existe
    if (perfumeEncontrado === undefined) {
        return <h1>Perfume no encontrado</h1>
    }

    // Entregamos el perfume a nuestra ficha
    return (
        <PerfumDetail perfume={perfumeEncontrado} />
    )
}