/**
 * Renders one or more JSON-LD objects as <script type="application/ld+json">.
 *
 * Null entries are dropped so callers can pass the result of schema builders
 * that return null when a page lacks the content a type requires.
 */
export function StructuredData({
  data,
}: {
  data: Array<object | null> | object;
}) {
  const schemas = (Array.isArray(data) ? data : [data]).filter(
    (schema): schema is object => schema !== null
  );

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}
    </>
  );
}
