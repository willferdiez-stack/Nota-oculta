import './App.css';
import logo from './assets/images/solar/imagotipo-fondo-oscuro.svg';

function App() {
  return (
    <main className="muestra">
      <img
        src={logo}
        alt="Nota Oculta"
        width={306}
        height={64}
      />
      <p className="etiqueta">Perfumes que conectan contigo</p>

      <h1 className="titulo-portada">Descubre tu esencia</h1>

      <p className="texto-intro">
        Tu ánimo, la estación, ese plan especial.
        Descubre una fragancia para lo que quieres vivir.
      </p>

      <div className="muestra__botones">
        <button type="button" className="boton boton--claro">
          Encontrar mi fragancia
        </button>

        <button type="button" className="boton boton--contorno-claro">
          Explorar perfumes
        </button>
      </div>
    </main>
  );
}

export default App;