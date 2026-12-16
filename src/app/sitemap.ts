import { projects } from "@/data/projects";
import { navigation } from "@/data/navigation";
import { origin } from "@/lib/site";
export default function sitemap() {
  return [
    "/",
    ...navigation.map((n) => n.href),
    ...projects.map((p) => "/projects/" + p.slug),
  ].map((path) => ({ url: new URL(path, origin).href }));
}
