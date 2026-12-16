import Inspector from "@/components/character/Inspector";
import { SectionTitle } from "@/components/ui";
import { metadata as makeMeta } from "@/lib/site";
export const metadata = makeMeta(
  "/loadout",
  "Loadout · Interactive profile",
  "Inspect eight pieces of equipment to explore Jeremiah Sosa’s projects, education and engineering experience.",
);
export default function Loadout() {
  return (
    <div className="page loadout">
      <SectionTitle index={3} />
      <Inspector />
    </div>
  );
}
