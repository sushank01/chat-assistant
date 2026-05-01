"use client";

import styles from "../app/page.module.css";

export default function HistoryList({ items }) {
  return (
    <div className={styles.card}>
      <h2 className={styles.historyTitle}>Recent replies</h2>
      <ul className={styles.historyList}>
        {items.map((item) => (
          <li key={item.id} className={styles.historyItem}>
            <div className={styles.historyMeta}>
              <span className={styles.historyTone}>{item.tone}</span>
              <span title={item.message}>
                {item.message.length > 60
                  ? `${item.message.slice(0, 60)}...`
                  : item.message}
              </span>
            </div>
            <div className={styles.historyReply}>{item.reply}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
