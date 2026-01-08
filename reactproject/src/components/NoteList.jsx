import NoteItem from "./NoteItem";

export default function NoteList({ notes, deleteNote }) {
  return (
    <div>
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          deleteNote={deleteNote}
        />
      ))}
    </div>
  );
}

