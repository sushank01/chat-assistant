"use client";

import { useState } from "react";
import styles from "./page.module.css";
import ReplyCard from "@/components/ReplyCard";
import HistoryList from "@/components/HistoryList";

const TONES = ["Flirty", "Funny", "Romantic", "Casual"];
const HISTORY_LIMIT = 5;

export default function HomePage() {
  const [message, setMessage] = useState("");
  const [tone, setTone] = useState("Flirty");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);

  async function handleGenerate(e) {
    e.preventDefault();
    setError("");
    setReply("");

    const trimmed = message.trim();
    if (!trimmed) {
      setError("Please enter a message first.");
      return;
    }

    setLoading(true);
    try {
      console.log("[page] POST /api/generate", { message: trimmed, tone });
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, tone }),
      });

      const data = await res.json();
      console.log("[page] response", res.status, data);
      if (!res.ok) {
        throw new Error(data?.error || "Something went wrong.");
      }

      const generated = (data.reply || "").trim();
      setReply(generated);

      // Keep the latest 5 replies in history (newest first).
      setHistory((prev) =>
        [
          { id: Date.now(), message: trimmed, tone, reply: generated },
          ...prev,
        ].slice(0, HISTORY_LIMIT)
      );
    } catch (err) {
      setError(err.message || "Unexpected error.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Chat Assistant</h1>
          <p className={styles.subtitle}>
            Paste a message, pick a vibe, and get a smooth reply in seconds.
          </p>
        </header>

        <form className={styles.card} onSubmit={handleGenerate}>
          <div className={styles.field}>
            <label htmlFor="message" className={styles.label}>
              Their message
            </label>
            <textarea
              id="message"
              className={styles.textarea}
              placeholder="e.g. Hey, what are you up to this weekend?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="tone" className={styles.label}>
              Tone
            </label>
            <select
              id="tone"
              className={styles.select}
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              disabled={loading}
            >
              {TONES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className={styles.button}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className={styles.spinner} aria-hidden="true" />
                Generating...
              </>
            ) : (
              "Generate Reply"
            )}
          </button>

          {error && <div className={styles.error}>{error}</div>}
        </form>

        {reply && <ReplyCard reply={reply} />}

        {history.length > 0 && <HistoryList items={history} />}

        <footer className={styles.footer}>
          Built with Next.js + OpenAI - runs locally on http://localhost:3000
        </footer>
      </div>
    </main>
  );
}
