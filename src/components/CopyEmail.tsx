"use client";

import { useState } from "react";
import styles from "./Contact.module.css";

const EMAIL = "swethakrishnan7399@gmail.com";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked: the email is still visible to select by hand
    }
  }

  return (
    <div className={styles.email}>
      <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <button onClick={copy} className={styles.copy}>
        {copied ? "Copied ✓" : "Copy"}
      </button>
    </div>
  );
}