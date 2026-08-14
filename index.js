import { renderSidebar } from "./Controls/sidebar.js";
import { renderNoteEditor } from "./Controls/noteEditor.js";

let selectedNoteId = null;

let myNotes = [
  {
    id: "1",
    title: "Einkaufsliste",
    createdAt: "2026-08-14T09:00:00Z",
    noteContent: "Einkaufsliste für heute muss noch geschrieben werden",
  },
  {
    id: "2",
    title: "Projektideen",
    createdAt: "2026-08-13T11:30:00Z",
    noteContent: "Projektideen für heute muss noch geschrieben werden",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  const sidebarContainer = document.getElementById("appContainer");

  const sidebar = renderSidebar(sidebarContainer, {
    onCreateNote: () => {
      myNotes.push({
        id: crypto.randomUUID(),
        title: "Neue Notiz",
        createdAt: new Date().toISOString(),
      });
      sidebar.setNotes(myNotes);
    },
    onSelectNote: (noteId) => {
      console.log("Note selected:", noteId);
      markNoteID(noteId);
    },
  });

  sidebar.setNotes(myNotes);

  const editor = renderNoteEditor(sidebarContainer, {
    onSave: (title, content) => {
      sidebar.setNotes([
        ...myNotes,
        {
          id: crypto.randomUUID(),
          title,
          createdAt: new Date().toISOString(),
          noteContent: content,
        },
      ]);
    },
    onDelete: () => {
      sidebar.setNotes(myNotes.filter((note) => note.id !== editor.id));
    },
  });
});

function markNoteID(noteId) {
  const previous = selectedNoteId
    ? document.getElementById(`sidebar-note-item-${selectedNoteId}`)
    : null;
  const next = document.getElementById(`sidebar-note-item-${noteId}`);

  previous?.classList.remove("selected");
  next?.classList.add("selected");

  selectedNoteId = noteId;
}
