import type { APIRoute } from "astro";
import { PRODUCTS, SITE } from "../data/site";

export const prerender = true;

export const GET: APIRoute = ({ site, url }) => {
  const origin = (site ?? url).origin.replace(/\/$/, "");
  const lines = [
    `# ${SITE.name} — Flexible LED Devil Eyes`,
    `> Site: ${origin}`,
    `> Brand: ${SITE.name} (${SITE.legalName}, est. ${SITE.founded}, Shenzhen)`,
    `> Slogan: ${SITE.slogan}`,
    `> Contact: ${SITE.email}`,
    "",
    "## Products",
    ...PRODUCTS.map(
      (p) =>
        `- PIX-STICK ${p.model}: ${p.pixels} (${p.leds} RGB LEDs), pitch ${p.pitch}, ${p.sizeCm} (${p.widthMm} mm), ${p.power}, ${p.weight}, IP65 PU + FPCB, Bluetooth APP + remote. ${origin}/products/${p.slug}/`,
    ),
    "",
    "## Key facts",
    "- All models: DC 5V, RGB full color, PU waterproof glue + FPCB flexible circuit, IP65, Bluetooth APP (iOS/Android) + one-button remote.",
    "- Compact series (32x16, 64x16, 64x20 Plus, 96x16): 5V 2A / 10 W, 4.5 m USB cable, 40 pcs/master carton.",
    "- Wide series (96x16 Plus, 144x16 Pro, 192x16 Max): DC 5V 4A / 20 W, 3.5 m cable, changeable-plug adapter, 12 pcs/master carton.",
    "- Certifications: IATF 16949, CE, FCC Part 15B, RoHS, IP65.",
    `- 2027 Catalog PDF: ${origin}/downloads/PIX-STICK_Product_Catalog_2027.pdf`,
    "",
    "## Main pages",
    `- Products: ${origin}/products/`,
    `- Applications: ${origin}/applications/`,
    `- Factory: ${origin}/about/`,
    `- Support & FAQ: ${origin}/support/`,
    `- Contact: ${SITE.email} | ${origin}/contact/`,
    `- Catalog 2027: ${origin}/catalog/`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
