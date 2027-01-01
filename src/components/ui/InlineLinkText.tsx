import React from "react";

/** Strip inline markdown links `[text](/path)` back to plain anchor text,
 * for places where the string also feeds JSON-LD (schema must stay clean). */
export function stripInlineLinks(text: string): string {
  return text.replace(/\[([^\]]+)\]\(\/[^)]+\)/g, "$1");
}

/**
 * Renders plain-text copy that may contain inline markdown-style links:
 *   [anchor text](/path)
 * Only supports absolute paths starting with /; external URLs are not linked.
 * The anchor text is rendered as a site link with the standard internal-link
 * visual language (cyan, no underline, hover underline).
 */
export function InlineLinkText({ text, className }: { text: string; className?: string }) {
  // Split on markdown link syntax, but only when the URL is an internal path
  const parts = text.split(/(\[[^\]]+\]\(\/[^)]+\))/g);

  return (
    <span className={className}>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(\/([^)]+)\)$/);
        if (m) {
          const [, anchor, path] = m;
          return (
            <a
              key={i}
              href={`/${path}`}
              className="text-[#00D4FF] no-underline hover:underline"
            >
              {anchor}
            </a>
          );
        }
        return part;
      })}
    </span>
  );
}
