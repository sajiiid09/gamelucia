import { staticPageMetadata } from "@/components/page/metadata";
import { StaticPage } from "@/components/page/StaticPage";

export const ensureStatic = "navigation";
export const generateMetadata = () => staticPageMetadata("privacy");

export default function Page() {
  return <StaticPage slug="privacy" />;
}
