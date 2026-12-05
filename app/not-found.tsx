import { Footer } from "@/components/layout/Footer";
import { Masthead } from "@/components/layout/Masthead";
import SiteNotFound from "./(site)/not-found";

/** Unmatched URLs: same chrome as the rest of the site. */
export default function NotFound() {
  return (
    <>
      <Masthead />
      <main id="main" className="flex-1">
        <SiteNotFound />
      </main>
      <Footer />
    </>
  );
}
