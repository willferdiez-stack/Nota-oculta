import logo from '../assets/images/solar/imagotipo-fondo-oscuro.svg';

function Header() {
    return (
        <header className="header">
            <a href="/" aria-label="Nota Oculta, ir al inicio">
                <img src={logo} alt="Nota Oculta" width="230" />
            </a>

            <nav className="header__nav" aria-label="Navegación principal">
                <a href="#descubrir">Descubrir</a>
                <a href="#explorar">Explorar perfumes</a>
                <a href="#coleccion">Mi colección</a>
            </nav>
        </header>
    );
}

export default Header;