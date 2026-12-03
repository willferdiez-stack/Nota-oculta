export default function NoteList({ title, notes }) {

    // Tu código aquí

    return (
        <div>
            <h2>{title}</h2>
            <ul>
                {notes.map((note) => (
                    <li key={note}>{note}</li>
                ))}
            </ul>
        </div>
    );

}