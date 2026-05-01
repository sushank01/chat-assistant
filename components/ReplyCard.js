"use client";

import { useState } from "react";
import styles from "../app/page.module.css";

export default function ReplyCard({ reply }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(reply);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Fallback for older browsers / non-secure contexts.
      const textarea = document.createElement("textarea");
      textarea.value = reply;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  }

  return (
    <div className={styles.replyBox}>
      <div className={styles.replyText}>{reply}</div>
      <div className={styles.replyActions}>
        <button
          type="button"
          onClick={handleCopy}
          className={styles.copyButton}
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
    </div>
  );
}
