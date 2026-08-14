import { renderSidebar } from "./Controls/sidebar.js";
import { renderNoteEditor } from "./Controls/noteEditor.js";

let selectedNoteId = null;
//Todo Next: check LocalStorage + If Delete select next Node
const defaultNotes = [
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

let myNotes =
  JSON.parse(localStorage.getItem("myNotes") || "null") || defaultNotes;

function saveNotes() {
  localStorage.setItem("myNotes", JSON.stringify(myNotes));
}

document.addEventListener("DOMContentLoaded", () => {
  const appContainer = document.getElementById("appContainer");

  const sidebar = renderSidebar(appContainer, {
    onCreateNote: () => {
      let newNode = {
        id: crypto.randomUUID(),
        title: "Neue Notiz",
        createdAt: new Date().toISOString(),
      };

      myNotes.push(newNode);
      sidebar.setNotes(myNotes);
      saveNotes();
      sidebar.onSelectNote(newNode.id);
    },
  });

  sidebar.setNotes(myNotes);

  const editor = renderNoteEditor(appContainer, {
    onSave: (title, content) => {
      console.log("onSave", title, content);
      const existingNote = myNotes.find(
        (note) => note.id === editor.selectedId,
      );
      console.log(existingNote);
      if (existingNote) {
        existingNote.title = title;
        existingNote.noteContent = content;
      }
      sidebar.setNotes(myNotes);

      localStorage.setItem("myNotes", JSON.stringify(myNotes));
    },
    onDelete: () => {
      myNotes = myNotes.filter((note) => note.id !== editor.selectedId);
      sidebar.setNotes(myNotes);
      saveNotes();
    },
  });

  sidebar.onSelectNote = (noteId) => {
    console.log("Todo: einfärben onSelectNote", noteId);
    const selectedNote = myNotes.find((note) => note.id === noteId);
    editor.SetSelectedNote(selectedNote);
    setSelectedBackgroundColor(noteId);
  };
});

function setSelectedBackgroundColor(noteId) {
  const noteItem = document.getElementById(`sidebar-note-item-${noteId}`);
  noteItem.classList.add("selected");

  if (selectedNoteId) {
    const selectedNoteItem = document.getElementById(
      `sidebar-note-item-${selectedNoteId}`,
    );
    selectedNoteItem.classList.remove("selected");
  }
  selectedNoteId = noteId;
}
