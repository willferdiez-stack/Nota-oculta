
function PerfumFilter({
    query,
    onQueryChange,
    family,
    onFamilyChange,
    families,
    onClear,
}) {
    return (
        <form
            className="perfum-filter"
            role="search"
            onSubmit={(event) => event.preventDefault()}
        >
            <div className="perfum-filter__fila">
                <div className="perfum-filter__busqueda">
                    <label className="explorar__sr-only" htmlFor="busqueda-perfume">
                        Buscar por nombre, marca o nota olfativa
                    </label>
                    <svg aria-hidden="true" viewBox="0 0 24 24">
                        <circle cx="10.8" cy="10.8" r="6.3" />
                        <path d="m15.5 15.5 4.2 4.2" />
                    </svg>
                    <input
                        type="search"
                        id="busqueda-perfume"
                        placeholder="Buscar por nombre, marca o nota olfativa"
                        value={query}
                        onChange={(event) => onQueryChange(event.target.value)}
                    />
                </div>

                <label className="explorar__sr-only" htmlFor="familia-perfume">
                    Filtrar por familia olfativa
                </label>
                <select
                    id="familia-perfume"
                    className="perfum-filter__familia"
                    value={family}
                    onChange={(event) => onFamilyChange(event.target.value)}
                >
                    <option value="">Todas las familias</option>
                    {families.map((item) => (
                        <option key={item} value={item}>{item}</option>
                    ))}
                </select>
            </div>

            <div className="perfum-filter__acciones">
                <button type="button" onClick={() => onQueryChange('cedro')}>
                    Buscar cedro
                </button>
                <button type="button" onClick={onClear}>
                    Limpiar búsqueda
                </button>
            </div>
        </form>
    );
}

export default PerfumFilter;