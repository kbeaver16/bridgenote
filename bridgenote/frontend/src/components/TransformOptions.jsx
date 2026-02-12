export default function TransformOptions({
  options,
  onChange,
  onGenerate,
  isLoading,
  error
}) {
  const handleToggle = (key) => (event) => {
    onChange({ ...options, [key]: event.target.checked });
  };

  return (
    <div>
      <div>
        <h3>Transform options</h3>
        <p>Choose the outputs you want to generate.</p>
      </div>
      <label>
        <input
          type="checkbox"
          checked={options.summary}
          onChange={handleToggle("summary")}
        />
        Summary
      </label>
      <label>
        <input
          type="checkbox"
          checked={options.actionItems}
          onChange={handleToggle("actionItems")}
        />
        Action items
      </label>
      <label>
        <input
          type="checkbox"
          checked={options.oneNotePage}
          onChange={handleToggle("oneNotePage")}
        />
        OneNote-ready page
      </label>
      <label>
        <input
          type="checkbox"
          checked={options.creativeRewrite}
          onChange={handleToggle("creativeRewrite")}
        />
        Creative rewrite
      </label>
      <label>
        <input
          type="checkbox"
          checked={options.explainLikeFive}
          onChange={handleToggle("explainLikeFive")}
        />
        Explain like I am five
      </label>
      <button type="button" onClick={onGenerate} disabled={isLoading}>
        {isLoading ? "Generating..." : "Generate outputs"}
      </button>
      {error ? <p>{error}</p> : null}
      <small>MCP context from WorkIQ, GitHub, and Learn is optional.</small>
    </div>
  );
}
