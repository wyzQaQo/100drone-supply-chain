/**
 * 渲染一个或多个 JSON-LD 结构化数据脚本。
 * 将 `<` 转义为 `\u003c`，防止任何字符串序列提前闭合 script 标签。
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
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}
