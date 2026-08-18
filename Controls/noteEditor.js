/** Editor für die Notizen
 * @param {HtmlElement} appContainer
 * @param {Object} options
 * @param {Function} options.onSave
 * @param {Function} options.onDelete
 */
let selectedId = null;

export function renderNoteEditor(appContainer, { onSave, onDelete }) {
  const noteEditor = document.createElement("div");
  noteEditor.className = "note-editor";
  appContainer.appendChild(noteEditor);

  const noteEditorHeader = document.createElement("div");
  noteEditorHeader.className = "note-editor-header";
  noteEditor.appendChild(noteEditorHeader);

  const noteEditorTitle = document.createElement("input");
  noteEditorTitle.type = "text";
  noteEditorTitle.placeholder = "Titel....";
  noteEditorTitle.className = "note-editor-title";
  noteEditorTitle.id = "note-editor-title";
  noteEditorTitle.tabIndex = 10;
  noteEditorHeader.appendChild(noteEditorTitle);

  const noteEditorContent = document.createElement("textarea");
  noteEditorContent.placeholder = "Notiz";
  noteEditorContent.tabIndex = 20;
  noteEditorContent.className = "note-editor-content";
  noteEditorContent.placeholder = "Bitte Notizeingeben....";
  noteEditor.appendChild(noteEditorContent);

  const noteEditorSaveBtn = document.createElement("button");
  noteEditorSaveBtn.className = "note-editor-save-btn";
  noteEditorSaveBtn.id = "note-editor-save-btn";
  noteEditorSaveBtn.tabIndex = 30;
  noteEditorSaveBtn.innerHTML = `
  <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
    <polyline points="17 21 17 13 7 13 7 21"/>
    <polyline points="7 3 7 8 15 8"/>
  </svg>`;
  noteEditorSaveBtn.onclick = () =>
    onSave(noteEditorTitle.value, noteEditorContent.value);
  noteEditorHeader.appendChild(noteEditorSaveBtn);

  const noteEditorDeleteBtn = document.createElement("button");
  noteEditorDeleteBtn.className = "note-editor-delete-btn";
  noteEditorDeleteBtn.tabIndex = 40;
  noteEditorDeleteBtn.innerHTML = `
  <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    <line x1="10" y1="11" x2="10" y2="17"></line>
    <line x1="14" y1="11" x2="14" y2="17"></line>
  </svg>`;
  noteEditorDeleteBtn.onclick = () => onDelete();
  noteEditorHeader.appendChild(noteEditorDeleteBtn);

  const noteEditorApi = {
    selectedId: null,
    btnSave: noteEditorSaveBtn,
    SetSelectedNote: (note) => {
      if (note) {
        noteEditorApi.selectedId = note.id;
        noteEditorTitle.value = note.title;
        noteEditorContent.value = note.noteContent;
      }
    },
  };

  return noteEditorApi;
}
