"use client";

import { useState } from "react";
import { tokenize, type Lang } from "./highlight";

// Syntax-highlighted code block.
//
// The old block was one flat colour with pre-wrap, so a long statement broke
// mid-expression and read as gibberish. This highlights, numbers the lines and
// scrolls horizontally instead of wrapping — the way an editor does.
//
// Hand-rolled rather than pulling in a highlighter: the whole tokeniser is
// smaller than the dependency would be, and section 69 asks us not to add heavy
// libraries for simple UI.

/* marks: 1-based lines to flag, as an editor flags the line a compiler error
   points at (a student's code on the teacher's exam dashboard). */
export function CodeBlock({ code, lang, filename, marks }: { code: string; lang: Lang; filename?: string; marks?: number[] }) {
  const [copied, setCopied] = useState(false);
  const lines = tokenize(code.replace(/\n+$/, ""), lang);
  const marked = new Set(marks || []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch { /* clipboard blocked; the code is still selectable */ }
  };

  return (
    <div className="codeblock">
      <div className="codeblock-bar">
        <span className="codeblock-name">{filename || (lang === "cpp" ? "main.cpp" : "main.py")}</span>
        <button className="codeblock-copy" onClick={copy} aria-label="Copy code">
          {copied ? "✓ nusxalandi" : "nusxalash"}
        </button>
      </div>
      <div className="codeblock-body">
        <pre className="codeblock-gutter" aria-hidden="true">{marked.size
          ? lines.map((_, n) => <span key={n} className={marked.has(n + 1) ? "codeblock-mark" : undefined}>{`${n + 1}\n`}</span>)
          : lines.map((_, n) => `${n + 1}\n`).join("")}</pre>
        <pre className="codeblock-code"><code>
          {/* One span per line, for the key. Only a flagged line gets a class,
              around its tokens and not its newline, so the underline ends
              with the code. */}
          {lines.map((toks, n) => {
            const tokens = toks.map((tk, j) => <span className={tk.c} key={j}>{tk.t}</span>);
            return <span key={n}>{marked.has(n + 1) ? <span className="codeblock-mark">{tokens}</span> : tokens}{"\n"}</span>;
          })}
        </code></pre>
      </div>
    </div>
  );
}
