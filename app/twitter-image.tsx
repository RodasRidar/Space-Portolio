import { renderOgImage } from "@/lib/og";
import { getSeoCopy } from "@/lib/site";

export const alt = getSeoCopy("en").ogImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage("en");
}
