export default function NoteInput({ value, onChange }) {
  return (
    <div>
      <div>
        <h3>Paste your note</h3>
        <p>Drop meeting notes, brainstorms, or rough drafts.</p>
      </div>
      <textarea
        name="note"
        placeholder="Paste your note here..."
        rows={12}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <small>Supports Markdown and plain text.</small>
    </div>
  );
}
