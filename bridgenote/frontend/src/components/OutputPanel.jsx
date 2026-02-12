export default function OutputPanel({ result, isLoading }) {
  return (
    <div>
      <div>
        <h3>Outputs</h3>
        <p>Preview structured results alongside your original note.</p>
      </div>
      {isLoading ? (
        <article>
          <h4>Working...</h4>
          <p>Generating outputs from your note.</p>
        </article>
      ) : null}
      {result ? (
        <>
          <article>
            <h4>Summary</h4>
            <p>{result.summary || "No summary returned."}</p>
          </article>
          <article>
            <h4>Action items</h4>
            {Array.isArray(result.actionItems) && result.actionItems.length ? (
              <ul>
                {result.actionItems.map((item, index) => (
                  <li key={`${item}-${index}`}>{item}</li>
                ))}
              </ul>
            ) : (
              <p>No action items returned.</p>
            )}
          </article>
          <article>
            <h4>OneNote-ready page</h4>
            <p>{result.oneNotePage || "No OneNote page returned."}</p>
          </article>
          {result.creativeRewrite ? (
            <article>
              <h4>Creative rewrite</h4>
              <p>{result.creativeRewrite}</p>
            </article>
          ) : null}
          {result.explainLikeFive ? (
            <article>
              <h4>Explain like I am five</h4>
              <p>{result.explainLikeFive}</p>
            </article>
          ) : null}
        </>
      ) : (
        <article>
          <h4>Awaiting outputs</h4>
          <p>Generate outputs to see structured results.</p>
        </article>
      )}
    </div>
  );
}
