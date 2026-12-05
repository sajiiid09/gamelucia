import { Footer } from "@/components/layout/Footer";
import { FixtureBanner } from "@/components/layout/FixtureBanner";
import { Masthead } from "@/components/layout/Masthead";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSiteSettings } from "@/lib/content";
import { organizationLd, websiteLd } from "@/lib/seo/jsonld";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const settings = await getSiteSettings();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[1000] focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
        Skip to content
      </a>
      <FixtureBanner />
      <Masthead />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <JsonLd data={[organizationLd(settings), websiteLd(settings)]} />
    </>
  );
}
