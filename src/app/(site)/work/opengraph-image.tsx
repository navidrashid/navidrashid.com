import { renderOg } from "../og";

export const alt = "Work by Navid Rashid: built, launched and sold.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    kicker: "Work",
    title: "Built, launched and sold.",
    subtitle: "Keybox · Pay Bill · JW Marriott Residences",
    subtitleSize: 34,
  });
}
