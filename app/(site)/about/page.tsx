import { staticPageMetadata } from "@/components/page/metadata";
import { StaticPage } from "@/components/page/StaticPage";

export const ensureStatic = "navigation";
export const generateMetadata = () => staticPageMetadata("about");

export default function Page() {
  return <StaticPage slug="about" />;
}
