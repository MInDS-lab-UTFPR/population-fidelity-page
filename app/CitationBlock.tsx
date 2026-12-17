"use client";

import { useRef, useState } from "react";
import { bibtex } from "@/content/paper";

type Status = "idle" | "copied" | "selected";

const labels: Record<Status, string> = {
  idle: "Copy",
  copied: "Copied",
  selected: "Selected",
};

const announcements: Record<Status, string> = {
  idle: "",
  copied: "BibTeX citation copied to clipboard.",
  selected: "BibTeX citation selected. Use your keyboard to copy it.",
};

export function CitationBlock() {
  const [status, setStatus] = useState<Status>("idle");
  const citation = useRef<HTMLElement>(null);

  async function copyCitation() {
    try {
      await navigator.clipboard.writeText(bibtex);
      setStatus("copied");
    } catch {
      if (citation.current) {
        window.getSelection()?.selectAllChildren(citation.current);
      }
      setStatus("selected");
    }
    window.setTimeout(() => setStatus("idle"), 2200);
  }

  return (
    <div className="citation-block">
      <div className="citation-toolbar">
        <span>BibTeX</span>
        <div>
          <a href="citation.bib" download>
            Download
          </a>
          <button type="button" onClick={copyCitation}>
            {labels[status]}
          </button>
        </div>
      </div>
      <pre role="region" aria-label="BibTeX citation" tabIndex={0}>
        <code ref={citation}>{bibtex}</code>
      </pre>
      <span className="visually-hidden" aria-live="polite">
        {announcements[status]}
      </span>
    </div>
  );
}
