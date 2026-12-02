/**
 * Multi-line headline renderer.
 *
 * The translated headlines in src/i18n/messages/*.json are stored with "\n"
 * separators so a translator can control where the line breaks fall. This turns
 * them into <br /> elements — the old hard-coded JSX had <br /> in the source,
 * which is why every locale rendered the English headline.
 *
 * The separating space is emitted at the START of each continuation line, not
 * before the <br />: React drops a whitespace-only text node that sits directly
 * before an element, which made extractors read "Ecosystemen China".
 */
export function Headline({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <span key={i}>
          {i > 0 ? " " : null}
          {line}
          {i < lines.length - 1 ? <br /> : null}
        </span>
      ))}
    </>
  );
}
