import { renderOg } from "../og";

export const alt = "About Navid Rashid: Sales taught me people. Building taught me everything else.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    kicker: "About",
    title: "Sales taught me people.",
    subtitle: "Building taught me everything else.",
  });
}
