/**
 * Small Portable Text builders for seed content. Inline markup supported in text:
 * **bold** and [label](href). Keys are deterministic so builds are stable.
 */
import type { Body, Img } from "../types";

type Span = { _type: "span"; _key: string; text: string; marks: string[] };
type MarkDef = { _type: "link"; _key: string; href: string };

export function createBuilder(prefix: string) {
  let n = 0;
  const k = () => `${prefix}${(++n).toString(36)}`;

  function inline(text: string): { children: Span[]; markDefs: MarkDef[] } {
    const children: Span[] = [];
    const markDefs: MarkDef[] = [];
    const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
    let last = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text))) {
      if (m.index > last) children.push({ _type: "span", _key: k(), text: text.slice(last, m.index), marks: [] });
      if (m[1] !== undefined) {
        children.push({ _type: "span", _key: k(), text: m[1], marks: ["strong"] });
      } else {
        const key = k();
        markDefs.push({ _type: "link", _key: key, href: m[3] });
        children.push({ _type: "span", _key: k(), text: m[2], marks: [key] });
      }
      last = re.lastIndex;
    }
    if (last < text.length) children.push({ _type: "span", _key: k(), text: text.slice(last), marks: [] });
    return { children, markDefs };
  }

  const block = (style: string, text: string, extra: Record<string, unknown> = {}) => ({ _type: "block", _key: k(), style, ...inline(text), ...extra });

  return {
    p: (text: string) => block("normal", text),
    h2: (text: string) => block("h2", text),
    h3: (text: string) => block("h3", text),
    ul: (items: string[]) => items.map((t) => block("normal", t, { listItem: "bullet", level: 1 })),
    ol: (items: string[]) => items.map((t) => block("normal", t, { listItem: "number", level: 1 })),
    steps: (title: string | undefined, items: [string, string?][]) => ({
      _type: "steps",
      _key: k(),
      title,
      items: items.map(([t, d]) => ({ _type: "step", _key: k(), title: t, detail: d })),
    }),
    table: (caption: string, columns: string[], rows: string[][]) => ({
      _type: "dataTable",
      _key: k(),
      caption,
      columns,
      rows: rows.map((cells) => ({ _type: "row", _key: k(), cells })),
    }),
    callout: (tone: "tip" | "warning" | "note", title: string, text: string) => ({ _type: "callout", _key: k(), tone, title, text }),
    video: (videoId: string, title: string, description?: string, uploadDate?: string) => ({ _type: "youtube", _key: k(), videoId, title, description, uploadDate }),
    image: (img: Img) => ({ _type: "imageWithAlt", _key: k(), ...img }),
    faq: (pairs: [string, string][]) => pairs.flatMap(([q, a]) => [block("h3", q), block("normal", a)]),
  };
}

export const flat = (...parts: (object | object[])[]): Body => parts.flat() as Body;
