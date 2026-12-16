import Systems from "@/components/Systems";
import { SectionTitle } from "@/components/ui";
import { metadata as makeMeta } from "@/lib/site";
export const metadata = makeMeta(
  "/systems",
  "Systems · Skills",
  "Browse languages, cloud tools, AI frameworks and testing practices with examples from software projects and research.",
);
export default function Page() {
  return (
    <div className="page">
      <SectionTitle index={4} />
      <Systems />
    </div>
  );
}
