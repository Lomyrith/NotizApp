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
  container.innerHTML = "";

  const sidebarContainer = createElement("div", "sidebarContainer");
  container.appendChild(sidebarContainer);

  const createSidebarHeader = createElement("div", "sidebar-header");
  sidebarContainer.appendChild(createSidebarHeader);

  const sortContainer = createElement("div", "sort-controls");
  const sortSelect = createElement("select", "sort-select");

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

  const createBtn = createElement("button", "btn-create-new-note", "+ Neue Notiz");
  createBtn.onclick = () => onCreateNote?.();
  createSidebarHeader.appendChild(createBtn);

  const listElement = createElement("ul", "note-list");
  sidebarContainer.appendChild(listElement);

  let currentNotes = [];

  const sidebarApi = {
    onSelectNote: onSelectNote ?? null,
    setNotes(notesList) {
      currentNotes = Array.isArray(notesList) ? notesList : [];
      updateList();
    },
    getNotes() {
      return currentNotes;
    },
  };

  function updateList() {
    listElement.innerHTML = "";
    const sortBy = sortSelect.value;

    const sortedNotes = [...currentNotes].sort((a, b) => {
      if (sortBy === "name") {
        return (a.title || "").localeCompare(b.title || "");
      }
      if (sortBy === "dateDown") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      return new Date(a.createdAt) - new Date(b.createdAt);
    });

    sortedNotes.forEach((note) => {
      const noteItem = createElement("div", "note-item");
      noteItem.id = `sidebar-note-item-${note.id}`;
      const titleSpan = createElement("span", "note-item-title", note.title || "N/A");
      const dateSpan = createElement(
        "span",
        "note-item-date",
        new Date(note.createdAt).toLocaleDateString(),
      );
      const noteContent = createElement("div", "note-item-content");
      noteContent.innerHTML = note.noteContent || "";

      noteItem.appendChild(titleSpan);
      noteItem.appendChild(noteContent);
      noteItem.appendChild(dateSpan);

      noteItem.onclick = () => sidebarApi.onSelectNote?.(note.id);
      listElement.appendChild(noteItem);
    });
  }

  sortSelect.onchange = () => updateList();

  return sidebarApi;
}
