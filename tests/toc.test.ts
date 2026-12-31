import { describe, expect, it } from "vitest";
import { extractToc, extractVideos, headingIds, slugify } from "@/lib/toc";
import type { Body } from "@/lib/content/types";

const h = (key: string, style: string, text: string) => ({ _type: "block", _key: key, style, children: [{ _type: "span", text }] });

describe("toc", () => {
  it("slugifies headings", () => {
    expect(slugify("Before you start: the Docks!")).toBe("before-you-start-the-docks");
    expect(slugify("Café run")).toBe("cafe-run");
  });

  it("extracts h2/h3 in order with unique ids", () => {
    const body = [h("a", "h2", "Steps"), h("b", "normal", "text"), h("c", "h3", "Steps"), h("d", "h2", "Steps")] as Body;
    expect(extractToc(body)).toEqual([
      { id: "steps", text: "Steps", level: 2 },
      { id: "steps-2", text: "Steps", level: 3 },
      { id: "steps-3", text: "Steps", level: 2 },
    ]);
    expect(headingIds(body).get("c")?.id).toBe("steps-2");
    expect(headingIds(body, "story--").get("c")?.id).toBe("story--steps-2");
  });

  it("skips empty headings and finds videos", () => {
    const body = [h("a", "h2", "  "), { _type: "youtube", _key: "v", videoId: "QdBZY2fkU-0", title: "T" }] as Body;
    expect(extractToc(body)).toEqual([]);
    expect(extractVideos(body)).toHaveLength(1);
  });
});
