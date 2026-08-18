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

window.addEventListener("keydown", (e) => {
  // 1. Korrektur: ctrlKey und metaKey richtig geschrieben
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
    e.preventDefault();

    console.log("save");

    let saveBtn = document.getElementById("note-editor-save-btn");
    if (saveBtn) {
      let title = document.getElementById("note-editor-title")?.value;
      let content = document.getElementById("note-editor-content")?.value;
      console.log("saveBtn found", title, content);
      saveBtn.click(title, content);
    }
  }
});

//DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {
  const appContainer = document.getElementById("appContainer");

  const sidebar = renderSidebar(appContainer, {
    onCreateNote: () => {
      let newNode = {
        id: crypto.randomUUID(),
        title: null, //"Neue Notiz",
        noteContent: null,
        createdAt: new Date().toISOString(),
      };

      myNotes.push(newNode);
      sidebar.setNotes(myNotes);
      saveNotes();
      sidebar.onSelectNote(newNode.id);
      let titleField = document.getElementById("note-editor-title");
      titleField.focus();
      setTimeout(function () {
        titleField.select();
      }, 100);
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
        existingNote.title = escape(title);
        existingNote.noteContent = escape(content);
      }
      sidebar.setNotes(myNotes);
      saveNotes();
    },
    onDelete: () => {
      myNotes = myNotes.filter((note) => note.id !== editor.selectedId);

      sidebar.afterDeletedNote(editor.selectedId, myNotes);
      saveNotes();
    },
  });

  sidebar.onSelectNote = (noteId) => {
    console.log("Todo: einfärben onSelectNote", noteId);
    const selectedNote = myNotes.find((note) => note.id === noteId);
    editor.btnSave.click(selectedNote.title, selectedNote.noteContent);
    editor.SetSelectedNote(selectedNote);
    setSelectedBackgroundColor(noteId);
  };

  function setSelectedBackgroundColor(noteId) {
    console.log("setSelectedBackgroundColor", noteId);
    const noteItem = document.getElementById(`sidebar-note-item-${noteId}`);
    console.log("setSelectedBackgroundColor → noteItem", noteItem);
    noteItem.classList?.add("selected");

    if (selectedNoteId) {
      const selectedNoteItem = document.getElementById(
        `sidebar-note-item-${selectedNoteId}`,
      );

      if (selectedNoteItem) selectedNoteItem.classList.remove("selected");
    }
    selectedNoteId = noteId;
  }

  //Das könte man noch umbauen, so dass die Kern-funktion in der sidebar.js ist und auch beim umsortieren das oberste Element ausgewählt wird
  function selectFirstVisibleNote() {
    const noteList = document.getElementById("note-list");

    const firstNote = noteList.querySelector(".note-item");

    if (firstNote) {
      noteList.querySelectorAll(".note-item").forEach((item) => {
        item.classList.remove("selected");
      });

      firstNote.classList.add("selected");

      firstNote.click();
    }
  }
  selectFirstVisibleNote();
});

function escape(htmlStr) {
  return htmlStr;
  // .replace(/&/g, "&amp;")
  // .replace(/</g, "&lt;")
  // .replace(/>/g, "&gt;")
  // .replace(/"/g, "&quot;")
  // .replace(/'/g, "&#39;");
}
