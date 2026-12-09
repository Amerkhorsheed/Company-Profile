import { site } from "../src/content/site.js";
import { solutions } from "../src/content/solutions.js";

const paths = ["/", "/solutions", ...solutions.map(({ slug }) => `/solutions/${slug}`), "/partners", "/about", "/contact"];

export default function sitemap() {
  return paths.map((path) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.split("/").length > 2 ? 0.7 : 0.8,
  }));
}
