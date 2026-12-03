import Destacados from '../components/Destacados.jsx';

function Inicio() {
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
          <button type="button" className="boton boton--claro">
            Explorar perfumes
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <a className="muestra__desliza" href="#destacados">
          Desliza para explorar ↓
        </a>
      </main>

      <Destacados />
    </>
  );
}

export default Inicio;
