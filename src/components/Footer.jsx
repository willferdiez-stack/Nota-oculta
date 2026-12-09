import './Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="footer__contenido">
                <div className="footer__marca">
                    <h2>Nota Oculta</h2>

                    <p>
                        Fragancias curadas para cada estado de ánimo y momento.
                    </p>
                </div>

                <div>
                    <h2>Explora</h2>

                    <ul>
                        <li>Descubrir</li>
                        <li>Explorar perfumes</li>
                        <li>Test de fragancias</li>
                        <li>Mi colección</li>
                    </ul>
                </div>

                <div className="footer__suscripcion">
                    <h2>Recibe nuevas notas olfativas</h2>

                    <label htmlFor="correo-footer">Tu correo electrónico</label>
                    <div className="footer__formulario">
                        <input
                            id="correo-footer"
                            type="email"
                            placeholder="nombre@ejemplo.com"
                            disabled
                        />

                        <button type="button" disabled>
                            Unirme
                        </button>
                    </div>
                </div>

            </div>

            <p className="footer__copyright">
                © 2026 Nota Oculta. Todos los derechos reservados.
            </p>
        </footer>
    );
}

export default Footer;