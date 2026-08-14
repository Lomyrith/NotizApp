/** Editor für die Notizen
 * @param {HtmlElement} noteEditorContainer
 * @param {Object} options
 * @param {Function} options.onSave
 * @param {Function} options.onDelete
 */
export function renderNoteEditor(noteEditorContainer, { onSave, onDelete }) {
  const noteEditor = document.createElement("div");
  noteEditor.className = "note-editor";
  noteEditorContainer.appendChild(noteEditor);

  const noteEditorHeader = document.createElement("div");
  noteEditorHeader.className = "note-editor-header";
  noteEditor.appendChild(noteEditorHeader);

  const noteEditorTitle = document.createElement("input");
  noteEditorTitle.type = "text";
  noteEditorTitle.placeholder = "Titel";
  noteEditorTitle.className = "note-editor-title";
  noteEditorHeader.appendChild(noteEditorTitle);

  const noteEditorContent = document.createElement("textarea");
  noteEditorContent.placeholder = "Notiz";
  noteEditorContent.className = "note-editor-content";
  noteEditor.appendChild(noteEditorContent);

  const noteEditorSaveBtn = document.createElement("button");
  noteEditorSaveBtn.className = "note-editor-save-btn";
  noteEditorSaveBtn.textContent = "Speichern";
  noteEditorSaveBtn.onclick = () =>
    onSave(noteEditorTitle.value, noteEditorContent.value);
  noteEditorHeader.appendChild(noteEditorSaveBtn);

  const noteEditorDeleteBtn = document.createElement("button");
  noteEditorDeleteBtn.className = "note-editor-delete-btn";
  noteEditorDeleteBtn.textContent = "Löschen";
  noteEditorDeleteBtn.onclick = () => onDelete();
  noteEditorHeader.appendChild(noteEditorDeleteBtn);

  return noteEditor;
}
