import React, { useState, useEffect } from "react";
import api from "../api";
import NoteForm from "./NoteForm";

export default function Notes() {
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    try {
      const res = await api.get("/notes");
      setNotes(res.data);
    } catch (err) {
      console.error("Error fetching notes", err);
    }
  };

  const deleteNote = async (id) => {
    await api.delete(`/notes/${id}`);
    fetchNotes();
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div>
      <h2>Your Notes</h2>
      <NoteForm onNoteAdded={fetchNotes} />
      <ul>
        {notes.map((n) => (
          <li key={n.id}>
            {n.title} - {n.content}
            <button onClick={() => deleteNote(n.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
