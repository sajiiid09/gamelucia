/** Renders schema.org JSON-LD. `<` is escaped so CMS text cannot close the script tag. */
export function JsonLd({ data }: { data: Record<string, unknown> | (Record<string, unknown> | null)[] | null }) {
  const items = (Array.isArray(data) ? data : [data]).filter(Boolean);
  if (!items.length) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(items.length === 1 ? items[0] : items).replace(/</g, "\\u003c") }}
    />
  );
}
