import { createBrowserRouter, Link } from "react-router";
import App from "./App.jsx";
import Inicio from "./pages/Inicio.jsx";
import MostrarPerfume from "./pages/PerfumDetailPage.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/",
                element: <Inicio />
            },
            {
                path: "/perfumes",
                element: (
                    <>
                        <h1>Catálogo en construcción</h1>
                        <Link to="/perfumes/1">Ver más</Link>
                    </>
                )
            },
            {
                path: "/perfumes/:id",
                element: <MostrarPerfume />
            },
            {
                path: "/coleccion",
                element: <h1>Mi colección de perfumes</h1>
            }
        ]
    }
]);

export default router;