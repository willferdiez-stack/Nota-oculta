export default function Paginador({
    currentPage,
    pages,
    totalPages,
    onPageChange,
}) {
    if (totalPages <= 1) return null;

    return (
        <nav className="explorar__paginador" aria-label="Paginación del catálogo">
            <button
                type="button"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
            >
                Anterior
            </button>
            {pages.map((page) => (
                <button
                    key={page}
                    type="button"
                    className={page === currentPage ? 'explorar__pagina--activa' : ''}
                    aria-label={`Página ${page}`}
                    aria-current={page === currentPage ? 'page' : undefined}
                    onClick={() => onPageChange(page)}
                >
                    {page}
                </button>
            ))}
            <button
                type="button"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
            >
                Siguiente
            </button>
        </nav>
    );
}
