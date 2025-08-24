import React from "react";
import ReactMarkdown from "react-markdown";

interface NoteEditorProps {
  note: string;
  onChange: (newText: string) => void;
}

export default function NoteEditor({ note, onChange }: NoteEditorProps) {
  return (
    <div className="flex flex-col md:flex-row gap-4 p-4">
      <textarea
        className="w-full md:w-1/2 h-[300px] border p-2 rounded resize-none"
        value={note}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Escribe tu nota en Markdown..."
      />
      <div className="w-full md:w-1/2 h-[300px] border p-2 rounded overflow-auto bg-gray-50">
        <ReactMarkdown>{note}</ReactMarkdown>
      </div>
    </div>
  );
}