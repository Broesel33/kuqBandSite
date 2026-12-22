import type { MetadataRoute } from "next";
import { galerieEvents } from "@/data/galerie";

const BASE_URL = "https://www.kreizundquer.at";

// Bewusst ohne lastModified: Das Build-Datum wäre bei jeder Veröffentlichung
// für alle Seiten neu und damit falsch.
export default function sitemap(): MetadataRoute.Sitemap {
  // Galerie-Detailseiten wachsen automatisch mit jedem neuen Event mit
  const galerieSeiten: MetadataRoute.Sitemap = galerieEvents.map((event) => ({
    url: `${BASE_URL}/galerie/${event.slug}`,
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [
    {
      url: BASE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/leistungen`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/termine`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ueber-uns`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/repertoire`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/faq`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/galerie`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...galerieSeiten,
    {
      url: `${BASE_URL}/kontakt`,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/datenschutz`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/impressum`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
