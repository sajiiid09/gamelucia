import type { TocItem } from "@/lib/toc";

/** "In this guide" jump list. Native <details>, open by default, no JavaScript. */
export function Toc({ items: all }: { items: TocItem[] }) {
  // Long guides list sections only; subsections would bury the jump list.
  const items = all.length > 10 ? all.filter((i) => i.level === 2) : all;
  if (items.length < 2) return null;
  return (
    <nav aria-label="In this guide" className="card">
      <details open className="group">
        <summary className="flex items-center justify-between px-5 py-3">
          <span className="font-display text-xl font-bold uppercase">In this guide</span>
          <svg className="size-5 text-muted transition-transform group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </summary>
        <ol className="space-y-2 border-t border-rule px-5 py-4 text-[0.9375rem]">
          {items.map((it) => (
            <li key={it.id} className={it.level === 3 ? "pl-4" : ""}>
              <a href={`#${it.id}`} className="font-medium text-ink-2 hover:text-accent-ink hover:underline">
                {it.text}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}
