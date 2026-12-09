import { useContext, useState } from 'react';
import { Link } from 'react-router';
import { FavoriteContext } from '../context/FavoriteContext.js';
import './Header.css';
import logo from '../assets/images/solar/imagotipo-fondo-oscuro.svg';
import corazonVacio from '../assets/icons/corazon-vacio.svg';
import corazonRelleno from '../assets/icons/corazon-relleno.svg';

function Header() {
    const { favorites } = useContext(FavoriteContext);
    const cantidadFavoritos = favorites.length;
    // useState guarda si el menú móvil está abierto o cerrado.
    const [menuAbierto, setMenuAbierto] = useState(false);
    return (
        <header className="header">
            <a href="/" aria-label="Nota Oculta, ir al inicio">
                <img src={logo} alt="Nota Oculta" width="320" />
            </a>

            <button
                type="button"
                className="header__menu-boton"
                onClick={() => setMenuAbierto(!menuAbierto)}
                aria-expanded={menuAbierto}
                aria-controls="menu-principal"
                aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
            >
                <span aria-hidden="true">{menuAbierto ? '×' : '☰'}</span>
            </button>

            <nav
                id="menu-principal"
                className={`header__nav ${menuAbierto ? 'header__nav--abierto' : ''}`}
                aria-label="Navegación principal"
            >
                <Link to="/explorar">Explorar perfumes</Link>

                <Link className="header__coleccion" to="/coleccion">
                    <img
                        src={cantidadFavoritos > 0 ? corazonRelleno : corazonVacio}
                        alt=""
                        width="28"
                        height="28"
                    />
                    Mi colección
                </Link>
            </nav>
        </header>
    );
}

export default Header;
