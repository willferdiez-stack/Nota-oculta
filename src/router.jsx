import { createBrowserRouter, Link } from "react-router";
import App from "./App.jsx";
import Inicio from "./pages/Inicio.jsx";
import MostrarPerfume from "./pages/PerfumDetailPage.jsx";
import Explorar from "./pages/Explorar.jsx";
import Coleccion from "./pages/Coleccion.jsx";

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
                path: "/explorar",
                element: <Explorar />
            },
            {
                path: "/perfumes/:id",
                element: <MostrarPerfume />
            },
            {
                path: "/coleccion",
                element: <Coleccion />
            }
        ]
    }
]);

export default router;