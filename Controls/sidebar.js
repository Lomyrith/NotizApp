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
 * @param {Function} options.onSelectNote - Callback, wenn eine Notiz ausgewählt wird
 */
export function renderSidebar(container, { onCreateNote, onSelectNote }) {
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
  createSidebarHeader.appendChild(sortContainer);

  const createBtn = createElement(
    "button",
    "btn-create-new-note",
    "+ Neue Notiz",
  );
  createBtn.onclick = () => onCreateNote();
  createSidebarHeader.appendChild(createBtn);

  const listElement = createElement("ul", "note-list");
  sidebarContainer.appendChild(listElement);

  let currentNotes = [];

  const sidebarApi = {
    onSelectNote: null, // Wird in index.js befüllt
    setNotes(notesList) {
      console.log("setNotes ausgeführt", notesList);
      currentNotes = notesList;
      updateList();
    },
    myNotes: listElement,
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

  function updateList(reSelect = false) {
    console.log("updateList");
    listElement.innerHTML = "";
    const sortBy = sortSelect.value;

    // Kopie der Notizen sortieren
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

      if (reSelect) {
        //müsste hier hin (selectNextNoteAfterDelete)?
      }
    });
  }

  function reSelectAfterDelete(lastIndex) {
    // 1. Falls keine Notizen mehr in der Sidebar sind:
    if (!sortedNotes || sortedNotes.length === 0) {
      console.log("Keine Notizen mehr vorhanden.");
      return;
    }

    // 2. Index absichern:
    // Wenn das letzte Element gelöscht wurde, nimm das neue letzte Element.
    let targetIndex = lastIndex;
    if (targetIndex >= sortedNotes.length) {
      targetIndex = sortedNotes.length - 1;
    }
    if (targetIndex < 0) targetIndex = 0;

    // 3. Nächste Notiz aus der aktuellen (sortierten) Liste holen
    const nextNote = sortedNotes[targetIndex];

    if (nextNote && nextNote.id !== undefined) {
      {
        let nextNoteItem = document.getElementById(
          `sidebar-note-item-${nextNote.id}`,
        );

        nextNoteItem?.click();

        // Scrollt in der Sidebar zur neuen Notiz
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
  // return {
  //   /**
  //    * Setzt die Liste der Notizen neu und rendert die Sidebar neu
  //    * @param {Array} notesList - Array von Notiz-Objekten [{id, title, createdAt, ...}]
  //    */
  //   onSelectNote: null,
  //   setNotes(notesList) {
  //     currentNotes = notesList;
  //     updateList();

  //   },
  // };
}
