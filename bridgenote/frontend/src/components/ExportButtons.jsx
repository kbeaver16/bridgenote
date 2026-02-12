export default function ExportButtons({ hasResult }) {
  return (
    <div>
      <div>
        <h3>Export</h3>
        <p>Send your results wherever you work next.</p>
      </div>
      <div>
        <button type="button" disabled={!hasResult}>
          Copy to clipboard
        </button>
        <button type="button" disabled={!hasResult}>
          Email to self
        </button>
        <button type="button" disabled={!hasResult}>
          Save as Markdown
        </button>
      </div>
      <small>Exports are placeholders until the backend is wired.</small>
    </div>
  );
}
