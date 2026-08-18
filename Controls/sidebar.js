function createElement(tag, className, textContent = "") {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (textContent) el.textContent = textContent;
  return el;
}

/**
 * Erzeugt die Sidebar-Komponente und hängt sie an den Container an.
 * @param {HTMLElement} container - Das Eltern-Element (z.B. <aside id="sidebar"></aside>)
 * @param {Object} options - Events und Konfiguration
 * @param {Function} options.onCreateNote - Callback, wenn "Neue Notiz" geklickt wird
 */
export function renderSidebar(container, { onCreateNote }) {
  container.innerHTML = ""; // Container leeren

  const sidebarContainer = createElement("div", "sidebarContainer");
  container.appendChild(sidebarContainer);

  const createSidebarHeader = createElement("div", "sidebar-header");
  sidebarContainer.appendChild(createSidebarHeader);

  const sortContainer = createElement("div", "sort-controls");
  const sortSelect = createElement("select", "sort-select");
  let sortedNotes = [];

  const optionDateDown = createElement("option", "", "Datum (↓)");
  optionDateDown.value = "dateDown";
  const optionDateUp = createElement("option", "", "Datum (↑)");
  optionDateUp.value = "dateUp";
  const optionName = createElement("option", "", "Name (Sortierung)");
  optionName.value = "name";
  sortSelect.value = "dateDown";
  sortSelect.appendChild(optionDateDown);
  sortSelect.appendChild(optionDateUp);
  sortSelect.appendChild(optionName);
  sortContainer.appendChild(sortSelect);

  const createBtn = createElement("button", "btn-create-new-note");
  createBtn.innerHTML = `
  <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <line x1="12" y1="5" x2="12" y2="19"></line>
  <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
  <span>Neue Notiz</span>`;
  createBtn.onclick = () => onCreateNote();

  const listElement = createElement("ul", "note-list");
  listElement.id = "note-list";

  createSidebarHeader.appendChild(createBtn);
  createSidebarHeader.appendChild(sortContainer);
  sidebarContainer.appendChild(listElement);

  let currentNotes = [];

  const sidebarApi = {
    onSelectNote: null, // Wird in index.js befüllt
    setNotes(notesList) {
      console.log("setNotes ausgeführt", notesList);
      currentNotes = notesList;
      updateList();
    },
    afterDeletedNote(deletedNoteId, updatedNotesList) {
      let targetIndex = sortedNotes.findIndex((n) => n.id === deletedNoteId);

      currentNotes = updatedNotesList;
      updateList();

      if (!sortedNotes || sortedNotes.length === 0) {
        console.log("Keine Notizen mehr vorhanden.");
        return;
      }

      if (targetIndex >= sortedNotes.length) {
        targetIndex = sortedNotes.length - 1;
      }
      if (targetIndex < 0) targetIndex = 0;

      const nextNote = sortedNotes[targetIndex];

      if (nextNote && nextNote.id !== undefined) {
        sidebarApi.onSelectNote?.(nextNote.id);

        setTimeout(() => {
          const item = document.getElementById(
            `sidebar-note-item-${nextNote.id}`,
          );
          item?.scrollIntoView({ block: "nearest" });
        }, 50);
      }
    },
  };

  function updateList() {
    console.log("updateList");
    listElement.innerHTML = "";
    const sortBy = sortSelect.value;

    sortedNotes = [...currentNotes].sort((a, b) => {
      if (sortBy === "name") {
        return a.title.localeCompare(b.title);
      } else if (sortBy === "dateDown") {
        // 'date' (Neueste zuerst)
        return new Date(b.createdAt) - new Date(a.createdAt);
      } else {
        // 'date' (ältestes zuerst)
        return new Date(a.createdAt) - new Date(b.createdAt);
      }
    });

    sortedNotes.forEach((note) => {
      const noteItem = createElement("div", "note-item");
      noteItem.id = `sidebar-note-item-${note.id}`;
      const titleSpan = createElement(
        "span",
        "note-item-title",
        note.title || "N/A",
      );
      const dateSpan = createElement(
        "span",
        "note-item-date",
        new Date(note.createdAt).toLocaleDateString(),
      );
      const noteContent = createElement("div", "note-item-content");
      noteContent.innerHTML = note.noteContent;

      noteItem.appendChild(titleSpan);
      noteItem.appendChild(noteContent);
      noteItem.appendChild(dateSpan);

      noteItem.onclick = () => sidebarApi.onSelectNote?.(note.id);
      listElement.appendChild(noteItem);
    });
  }

  function reSelectAfterDelete(lastIndex) {
    if (!sortedNotes || sortedNotes.length === 0) {
      console.log("Keine Notizen mehr vorhanden.");
      return;
    }

    let targetIndex = lastIndex;
    if (targetIndex >= sortedNotes.length) {
      targetIndex = sortedNotes.length - 1;
    }
    if (targetIndex < 0) targetIndex = 0;

    const nextNote = sortedNotes[targetIndex];

    if (nextNote && nextNote.id !== undefined) {
      {
        let nextNoteItem = document.getElementById(
          `sidebar-note-item-${nextNote.id}`,
        );

        nextNoteItem?.click();

        setTimeout(() => {
          const item = document.getElementById(
            `sidebar-note-item-${nextNote.id}`,
          );
          item?.scrollIntoView({ block: "nearest" });
        }, 50);
      }
      myNotes: listElement;
    }
  }

  sortSelect.onchange = () => updateList();

  return sidebarApi;
}
