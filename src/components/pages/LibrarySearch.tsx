"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Filters the server-rendered library in place. Every article stays in the
 * HTML; this only hides list items whose title and summary do not contain the
 * typed words, and hides groups left empty. Strings arrive translated.
 */
export default function LibrarySearch({ label, empty, clear }: { label: string; empty: string; clear: string }) {
  const [q, setQ] = useState("");
  const [none, setNone] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const root = inputRef.current?.closest(".nd-library");
    if (!root) return;
    const words = q.toLocaleLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    root.querySelectorAll<HTMLElement>("[data-lib-q]").forEach((li) => {
      const hay = li.dataset.libQ || "";
      const hit = words.every((w) => hay.includes(w));
      li.hidden = !hit;
      if (hit) shown++;
    });
    // Hide sub-groups, lists and groups with nothing left in them.
    root.querySelectorAll<HTMLElement>("[data-lib-box]").forEach((box) => {
      box.hidden = words.length > 0 && !box.querySelector("[data-lib-q]:not([hidden])");
    });
    root.classList.toggle("is-searching", words.length > 0);
    setNone(words.length > 0 && shown === 0);
  }, [q]);

  return (
    <div className="nd-lib-search" role="search">
      <label htmlFor="nd-lib-q" className="sr-only">
        {label}
      </label>
      <input
        ref={inputRef}
        id="nd-lib-q"
        type="search"
        placeholder={label}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        autoComplete="off"
        spellCheck={false}
      />
      {q && (
        <button type="button" onClick={() => { setQ(""); inputRef.current?.focus(); }}>
          {clear}
        </button>
      )}
      <p className="nd-lib-none" aria-live="polite">
        {none ? empty : ""}
      </p>
    </div>
  );
}
