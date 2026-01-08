export default function NoteItem({ note, deleteNote }) {
  return (
    <div style={{ border: "1px solid #d6e381ff", margin: "5px", padding: "5px" }}>
      <p>{note.title}</p>
      <button onClick={() => deleteNote(note.id)}>Delete</button>
    </div>
  );
}

