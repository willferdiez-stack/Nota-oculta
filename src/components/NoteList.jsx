function extraerNombreNota(note) {
    if (typeof note === 'string') return note;
    if (typeof note?.name === 'string') return note.name;
    return null;
}

export default function NoteList({ title, notes }) {
    const listaNotas = Array.isArray(notes)
        ? notes
        : typeof notes === 'string'
            ? [notes]
            : notes && typeof notes === 'object'
                ? [notes]
                : [];
    const nombresNotas = listaNotas.map(extraerNombreNota).filter(Boolean);

    return (
        <div>
            <h2>{title}</h2>
            <ul>
                {nombresNotas.length > 0
                    ? nombresNotas.map((note, index) => (
                        <li key={`${note}-${index}`}>{note}</li>
                    ))
                    : <li>Sin notas disponibles</li>}
            </ul>
        </div>
    );
}