import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-site section-gap">
      <h1 className="text-[length:var(--text-display-s)]">That page is not here</h1>
      <p className="mt-4 max-w-xl text-lg text-ink-2">The guide may have moved, or the link may be wrong. Try searching for it.</p>
      <form action="/search" method="get" role="search" className="mt-6 flex max-w-md">
        <label htmlFor="nf-q" className="sr-only">
          Search guides
        </label>
        <input id="nf-q" name="q" type="search" className="w-full min-w-0 border border-rule bg-paper px-3 py-2.5" />
        <button type="submit" className="bg-ink px-5 font-semibold text-paper hover:bg-accent hover:text-on-accent">
          Search
        </button>
      </form>
      <p className="mt-6">
        <Link href="/" className="link-accent">
          Back to the front page
        </Link>
      </p>
    </div>
  );
}
