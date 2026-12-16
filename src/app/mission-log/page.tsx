import MissionLog from "@/components/MissionLog";
import { SectionTitle } from "@/components/ui";
import { metadata as makeMeta } from "@/lib/site";
export const metadata = makeMeta(
  "/mission-log",
  "Mission log · Objectives",
  "Explore Jeremiah’s active projects, completed research and leadership milestones, and longer-term goals.",
);
export default function Page() {
  return (
    <div className="page">
      <SectionTitle index={5} />
      <MissionLog />
    </div>
  );
}
