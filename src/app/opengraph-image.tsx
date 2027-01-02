import { revamp } from "./(site)/content";
import { renderOg } from "./(site)/og";

export const alt = `Navid Rashid: ${revamp.hero.subtitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The share preview for the home page, and for any page without its own. */
export default function Image() {
  return renderOg({
    kicker: "Toronto to Dubai",
    title: "Navid Rashid",
    titleSize: 92,
    subtitle: revamp.hero.subtitle,
  });
}
