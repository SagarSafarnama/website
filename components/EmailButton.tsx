"use client";

import { useState } from "react";
import { EmailIcon } from "@/components/icons";

/** Opens the mail app, and shows the address for visitors who don't have one. */
export default function EmailButton({ email }: { email: string }) {
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = () => {
    // if copying is blocked, the address can still be selected by hand
    navigator.clipboard?.writeText(email).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      },
      () => {},
    );
  };

  return (
    <>
      <a className="wood button" href={`mailto:${email}`} onClick={() => setShown(true)}>
        <EmailIcon />
        <span>Send Me an Email</span>
      </a>
      {shown && (
        <p className="paper email-reveal">
          <span>{email}</span>
          <button type="button" onClick={copy} aria-live="polite">
            {copied ? "Copied!" : "Copy"}
          </button>
        </p>
      )}
    </>
  );
}
