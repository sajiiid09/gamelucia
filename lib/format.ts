const dateFmt = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

/** Deterministic (UTC) so server and client render the same string. */
export function formatDate(iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso.length === 10 ? `${iso}T00:00:00Z` : iso);
  return Number.isNaN(d.getTime()) ? "" : dateFmt.format(d);
}

const TYPE_LABEL: Record<string, string> = {
  guide: "Guide",
  walkthrough: "Walkthrough",
  mission: "Mission",
  list: "List",
  comparison: "Comparison",
  news: "News",
  explainer: "Explainer",
};

export function contentTypeLabel(type: string): string {
  return TYPE_LABEL[type] ?? "Guide";
}
