import { createBrowserRouter, Link } from "react-router";
import App from "./App.jsx";
import MostrarPerfume from "./pages/PerfumDetailPage.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />
    },
    {
        path: "/perfumes",
        element: (
            <>
                <h1>Catálogo en construcción</h1>

                <Link to="/" className="back-link">
                    Ver más
                </Link>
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
]);

export default router;