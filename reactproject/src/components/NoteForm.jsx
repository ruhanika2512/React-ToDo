import { useState } from "react";

export default function NoteForm({ addNote }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) {
      setError("Title cannot be empty");
      return;
    }

    addNote({
      id: Date.now(),
      title: title.trim(),
    });

    setTitle("");
    setError("");
  }

  function handleChange(e) {
    setTitle(e.target.value);

    
    if (error) {
      setError("");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter note title"
        value={title}
        onChange={handleChange}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button disabled={!title.trim()}>Submit</button>
    </form>
  );
}

