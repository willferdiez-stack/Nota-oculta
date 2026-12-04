import Destacados from '../components/Destacados.jsx';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { fetchPerfumes } from '../services/apiService.js';


function Inicio({ onDiscoverPerfume }) {
  // useState guarda los perfumes, la carga y los errores.
  const [perfumes, setPerfumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect inicia la consulta cuando se monta la página.
  useEffect(() => {
    const controller = new AbortController();

    async function getPerfumesFromApi() {
      const result = await fetchPerfumes(controller.signal);

      // Si se canceló la petición, no actualizamos el estado.
      if (controller.signal.aborted) return;

      if (result.error) {
        setError(result.error.message);
      } else {
        setPerfumes(result.data);
        setError(null);
      }

      setLoading(false);
    }

    getPerfumesFromApi();

    // Cancela la petición cuando se desmonta la página.
    return () => controller.abort();
  }, []);

  return (
    <>
      <main className="muestra">
        <p className="etiqueta">Perfumes que conectan contigo</p>

        <h1 className="titulo-portada">
          Descubre
          <br />
          tu esencia.
        </h1>

        <p className="texto-intro">
          Tu ánimo, la estación, ese plan especial.
          <br />
          Descubre una fragancia para lo que quieres vivir.
        </p>

        <div className="muestra__botones">
          <Link to="/explorar" className="boton boton--claro">
            Explorar perfumes
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <a className="muestra__desliza" href="#destacados">
          Perfumes Destacados ↓
        </a>
      </main>

      <Destacados
        perfumes={perfumes}
        loading={loading}
        error={error}
        onDiscoverPerfume={onDiscoverPerfume}
      />
      
    </>
  );
}


export default Inicio;
