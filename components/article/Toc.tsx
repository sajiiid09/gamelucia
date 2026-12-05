import type { TocItem } from "@/lib/toc";

/** Table of contents. Collapsible on small screens with <details>, no JavaScript. */
export function Toc({ items }: { items: TocItem[] }) {
  if (items.length < 2) return null;
  const list = (
    <ol className="space-y-2 text-sm">
      {items.map((it) => (
        <li key={it.id} className={it.level === 3 ? "pl-4" : ""}>
          <a href={`#${it.id}`} className="text-ink-2 hover:text-ink hover:underline">
            {it.text}
          </a>
        </li>
      ))}
    </ol>
  );
  return (
    <nav aria-label="On this page" className="font-ui">
      <details className="border-y border-rule lg:hidden">
        <summary className="py-3 text-sm font-semibold">On this page</summary>
        <div className="pb-4">{list}</div>
      </details>
      <div className="hidden lg:block">
        <p className="mb-3 border-b-2 border-rule-strong pb-2 text-sm font-semibold">On this page</p>
        {list}
      </div>
    </nav>
  );
}
