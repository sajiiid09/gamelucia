import Image from "next/image";
import Link from "next/link";
import { PortableText, type PortableTextBlock, type PortableTextComponentProps, type PortableTextComponents } from "next-sanity";
import type { Body, Img, YouTubeVideo } from "@/lib/content/types";
import { headingIds } from "@/lib/toc";
import { YouTubeFacade } from "./YouTubeFacade";

type Step = { _key: string; title: string; detail?: string };
type Row = { _key: string; cells?: string[] };

function isInternal(href: string) {
  return href.startsWith("/") || href.startsWith("#");
}

function components(ids: ReturnType<typeof headingIds>): PortableTextComponents {
  const heading = (Tag: "h2" | "h3") =>
    function Heading({ value, children }: PortableTextComponentProps<PortableTextBlock>) {
      const id = ids.get(value._key ?? "")?.id;
      return <Tag id={id}>{children}</Tag>;
    };

  return {
    block: { h2: heading("h2"), h3: heading("h3") },
    marks: {
      link: ({ value, children }) => {
        const href: string = value?.href ?? "#";
        return isInternal(href) ? (
          <Link href={href}>{children}</Link>
        ) : (
          <a href={href} rel="noopener">
            {children}
          </a>
        );
      },
    },
    types: {
      imageWithAlt: ({ value }: { value: Img }) =>
        value?.src ? (
          <figure className="my-8">
            <Image src={value.src} alt={value.alt} width={value.width} height={value.height} sizes="(min-width: 1024px) 760px, 100vw" className="h-auto w-full rounded-[var(--radius)]" />
            {value.caption || value.credit ? (
              <figcaption className="mt-2 font-ui text-sm text-muted">
                {value.caption}
                {value.caption && value.credit ? " " : ""}
                {value.credit ? <span>Image: {value.credit}</span> : null}
              </figcaption>
            ) : null}
          </figure>
        ) : null,
      youtube: ({ value }: { value: YouTubeVideo }) => (value?.videoId ? <YouTubeFacade video={value} /> : null),
      callout: ({ value }: { value: { tone?: string; title?: string; text: string } }) => (
        <aside className="card my-8 border-l-4 border-accent px-5 py-4 font-ui" role="note">
          <p className="text-sm font-bold text-accent-ink uppercase">{value.title || (value.tone === "warning" ? "Warning" : value.tone === "note" ? "Note" : "Tip")}</p>
          <p className="mt-1 text-[1rem] leading-relaxed text-ink-2">{value.text}</p>
        </aside>
      ),
      steps: ({ value }: { value: { title?: string; items?: Step[] } }) => (
        <section className="my-8 font-ui">
          {value.title ? <p className="mb-3 text-sm font-semibold text-ink">{value.title}</p> : null}
          <ol className="card m-0 list-none p-0">
            {(value.items ?? []).map((s, i) => (
              <li key={s._key} className="m-0 grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-b border-rule px-4 py-4 last:border-b-0">
                <span className="sunset-text font-display text-3xl leading-none font-bold" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold text-ink">{s.title}</p>
                  {s.detail ? <p className="mt-1 text-[1rem] leading-relaxed text-ink-2">{s.detail}</p> : null}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ),
      dataTable: ({ value }: { value: { caption: string; columns?: string[]; rows?: Row[] } }) => (
        <div className="my-8 overflow-x-auto font-ui">
          <table className="card w-full border-collapse text-left text-[0.9375rem]">
            <caption className="mb-2 text-left text-sm text-muted">{value.caption}</caption>
            <thead>
              <tr className="sunset-bar">
                {(value.columns ?? []).map((c) => (
                  <th key={c} scope="col" className="px-3 py-2.5 font-bold">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(value.rows ?? []).map((r) => (
                <tr key={r._key} className="border-b border-rule">
                  {(r.cells ?? []).map((cell, i) => (
                    <td key={`${r._key}-${i}`} className={`px-3 py-2.5 align-top ${i === 0 ? "font-semibold text-ink" : "text-ink-2"}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ),
      spoiler: ({ value }: { value: { label?: string; text: string } }) => (
        <details className="my-8 border border-rule bg-paper-2 font-ui">
          <summary className="px-4 py-3 text-sm font-semibold text-ink">{value.label || "Show spoiler"}</summary>
          <p className="border-t border-rule px-4 py-3 text-[1rem] leading-relaxed text-ink-2">{value.text}</p>
        </details>
      ),
    },
  };
}

/**
 * Renders Portable Text. `slots` inserts server-rendered nodes (ads) after the
 * given top-level block index, never before the first heading.
 */
export function PortableBody({ value, slots = {}, idPrefix = "" }: { value: Body; slots?: Record<number, React.ReactNode>; idPrefix?: string }) {
  const ids = headingIds(value, idPrefix);
  const comps = components(ids);
  const blocks = value as ({ _key: string; _type: string } & Record<string, unknown>)[];
  const cuts = Object.keys(slots)
    .map(Number)
    .filter((i) => i < blocks.length - 1)
    .sort((a, b) => a - b);

  if (!cuts.length) return <div className="prose-reading">{<PortableText value={value as never} components={comps} />}</div>;

  const parts: React.ReactNode[] = [];
  let start = 0;
  for (const cut of [...cuts, blocks.length - 1]) {
    parts.push(<PortableText key={`pt-${start}`} value={blocks.slice(start, cut + 1) as never} components={comps} />);
    if (slots[cut]) parts.push(<div key={`slot-${cut}`}>{slots[cut]}</div>);
    start = cut + 1;
  }
  return <div className="prose-reading">{parts}</div>;
}

