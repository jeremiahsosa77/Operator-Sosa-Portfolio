import Home from "@/components/Home";
import { person, metadata as makeMeta, schema } from "@/lib/site";
export const metadata = makeMeta(
  "/",
  "Jeremiah Sosa | Software Engineer",
  "Jeremiah Sosa’s software engineering portfolio. Explore applied AI, coastal forecasting, full-stack applications and an interactive operator loadout.",
);
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schema(person) }}
      />
      <Home />
    </>
  );
}
