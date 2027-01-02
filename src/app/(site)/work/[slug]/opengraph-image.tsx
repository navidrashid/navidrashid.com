import { renderOg } from "../../og";
import { workSlugs, workSummary } from "../content";

export const alt = "A project by Navid Rashid";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export const generateStaticParams = () => workSlugs.map((slug) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const summary = workSummary(slug);
  return renderOg({
    kicker: "Work",
    title: summary?.name ?? "Work",
    subtitle: summary?.line ?? "",
    subtitleSize: 34,
  });
}
