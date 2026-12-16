import Operations from "@/components/projects/Operations";
import { SectionTitle } from "@/components/ui";
import { metadata as makeMeta } from "@/lib/site";
export const metadata = makeMeta(
  "/projects",
  "Operations · Projects",
  "Explore six engineering projects, from coastal water forecasts to playlist evaluation, with code, previews and project decisions.",
);
export default function Projects() {
  return (
    <div className="page">
      <SectionTitle index={2} />
      <Operations />
    </div>
  );
}
