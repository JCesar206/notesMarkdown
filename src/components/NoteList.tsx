import { useState, useEffect } from "react";
import NoteEditor from "./NoteEditor";

interface Note {
  id: number;
  content: string;
}

export default function NoteList() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNoteId, setSelectedNoteId] = useState<number | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("notes");
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    const newNote = { id: Date.now(), content: "" };
    setNotes([newNote, ...notes]);
    setSelectedNoteId(newNote.id);
  };

  const updateNote = (id: number, newText: string) => {
    setNotes(notes.map(n => n.id === id ? { ...n, content: newText } : n));
  };

  const deleteNote = (id: number) => {
    setNotes(notes.filter(n => n.id !== id));
    if (selectedNoteId === id) setSelectedNoteId(null);
  };

  const selectedNote = notes.find(n => n.id === selectedNoteId);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex gap-4">
        <button
          onClick={addNote}
          className="bg-green-400 text-white font-semibold px-4 py-2 rounded hover:bg-green-600"
        >
          Agregar Nota
        </button>
        {selectedNoteId && (
          <button
            onClick={() => setSelectedNoteId(selectedNoteId)}
            className="bg-yellow-400 text-white font-semibold px-4 py-2 rounded hover:bg-yellow-600"
          >
            Editar Nota
          </button>
        )}
        {selectedNoteId && (
          <button
            onClick={() => deleteNote(selectedNoteId)}
            className="bg-red-500 text-white font-semibold px-4 py-2 rounded hover:bg-red-600"
          >
            Eliminar Nota
          </button>
        )}
      </div>

      <div className="flex flex-wrap justify-center gap-4 max-w-5xl">
        {notes.length === 0 && <p className="text-gray-500">No hay notas.</p>}
        {notes.map((note) => (
          <div
            key={note.id}
            className={`border rounded p-4 w-64 h-40 cursor-pointer flex flex-col justify-between ${
              selectedNoteId === note.id ? "bg-blue-100" : "bg-white"
            }`}
            onClick={() => setSelectedNoteId(note.id)}
          >
            <div className="truncate">{note.content || "Nueva nota"}</div>
          </div>
        ))}
      </div>

      {selectedNote && (
        <div className="w-full max-w-5xl">
          <NoteEditor
            note={selectedNote.content}
            onChange={(newText) => updateNote(selectedNote.id, newText)}
          />
        </div>
      )}
    </div>
  );
}
