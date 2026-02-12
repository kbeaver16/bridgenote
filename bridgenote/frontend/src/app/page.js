"use client";

import { useState } from "react";
import NoteInput from "@/components/NoteInput.jsx";
import TransformOptions from "@/components/TransformOptions.jsx";
import OutputPanel from "@/components/OutputPanel.jsx";
import ExportButtons from "@/components/ExportButtons.jsx";
import styles from "./page.module.css";

export default function Home() {
  const [note, setNote] = useState("");
  const [options, setOptions] = useState({
    summary: true,
    actionItems: true,
    oneNotePage: true,
    creativeRewrite: false,
    explainLikeFive: false
  });
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!note.trim()) {
      setError("Add a note before generating outputs.");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "";
      const response = await fetch(`${baseUrl}/api/transform`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ note, options })
      });

      if (!response.ok) {
        throw new Error("Transform request failed.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.backdrop} aria-hidden="true" />
      <main className={styles.shell}>
        <header className={styles.hero}>
          <p className={styles.kicker}>BridgeNote</p>
          <h1>Turn messy notes into clear next steps.</h1>
          <p className={styles.lede}>
            Transform pasted notes into summaries, action items, OneNote-ready
            pages, creative rewrites, and explain-like-I-am-five versions.
          </p>
          <div className={styles.badges}>
            <span>WorkIQ</span>
            <span>GitHub</span>
            <span>Learn</span>
          </div>
        </header>

        <section className={styles.grid}>
          <section className={`${styles.panel} ${styles.panelNote} ${styles.delay1}`}>
            <NoteInput value={note} onChange={setNote} />
          </section>
          <section className={`${styles.panel} ${styles.panelOptions} ${styles.delay2}`}>
            <TransformOptions
              options={options}
              onChange={setOptions}
              onGenerate={handleGenerate}
              isLoading={isLoading}
              error={error}
            />
          </section>
          <section className={`${styles.panel} ${styles.panelOutputs} ${styles.delay3}`}>
            <OutputPanel result={result} isLoading={isLoading} />
          </section>
          <section className={`${styles.panel} ${styles.panelExport} ${styles.delay4}`}>
            <ExportButtons hasResult={Boolean(result)} />
          </section>
        </section>
      </main>
    </div>
  );
}
