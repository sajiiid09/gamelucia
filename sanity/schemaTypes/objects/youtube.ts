import { defineField, defineType } from "sanity";

export const youtube = defineType({
  name: "youtube",
  title: "YouTube video",
  type: "object",
  fields: [
    defineField({ name: "videoId", title: "Video ID", type: "string", description: "The 11-character id from the URL (youtube.com/watch?v=…).", validation: (r) => r.required().regex(/^[A-Za-z0-9_-]{11}$/, { name: "YouTube id" }) }),
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "description", type: "text", rows: 2, description: "Required for VideoObject structured data." }),
    defineField({ name: "uploadDate", type: "date", description: "Required for VideoObject structured data." }),
    defineField({ name: "duration", type: "string", description: "ISO 8601, e.g. PT4M12S.", validation: (r) => r.regex(/^PT(\d+H)?(\d+M)?(\d+S)?$/, { name: "ISO 8601 duration" }) }),
  ],
  preview: { select: { title: "title", subtitle: "videoId" } },
});
