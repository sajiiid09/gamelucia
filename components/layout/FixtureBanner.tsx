import { useFixtures } from "@/lib/env";

/** Visible whenever labelled sample content is being served. */
export function FixtureBanner() {
  if (!useFixtures) return null;
  return (
    <div role="note" className="bg-accent text-on-accent">
      <p className="container-site py-2 text-sm font-medium">
        Local preview: no Sanity project is connected, so this build serves the launch articles from the repo. Nothing here is indexed.
      </p>
    </div>
  );
}
