import { site } from "../../content/site.js";

// A page-level openGraph replaces the inherited one, so the shared card is listed explicitly.
const OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: connected technology` };

/** Builds consistent Next.js metadata for a page from its title, description and path. */
export default function pageMetadata({ title, description = site.description, path = "/" }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: title ? `${title} · ${site.name}` : site.name,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: title ?? site.name, description, images: [OG_IMAGE.url] },
  };
}
