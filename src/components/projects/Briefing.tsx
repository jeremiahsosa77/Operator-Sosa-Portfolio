import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CodeXml,
  MapPin,
  ChevronRight,
} from "lucide-react";
import type { Project } from "@/data/projects";

function Scoring() {
  return (
    <div className="score-graphic">
      <svg
        viewBox="0 0 800 320"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <defs>
          <pattern
            id="streets"
            patternUnits="userSpaceOnUse"
            width="66"
            height="40"
            patternTransform="rotate(-28)"
          >
            <rect
              width="66"
              height="40"
              stroke="#415868"
              strokeWidth="3"
              fill="#1d2c36"
            />
            <path d="M16 0V40M36 0V40M52 0V40M0 20H66" stroke="#2f424d" />
          </pattern>
        </defs>
        <rect width="800" height="320" fill="url(#streets)" />
        <path
          d="M0 255 Q480 95 512 133T800 27 M10 38L550 232L830 245 M376 -60L316 82Q300 117 500 200L715 380"
          fill="none"
          stroke="#536f80"
          strokeWidth="10"
        />
        <path
          d="M285 228L410 161L395 128L521 61"
          stroke="#ff851b"
          fill="none"
          strokeWidth="4"
          strokeDasharray="7 4"
        />
        <circle cx="285" cy="228" r="12" fill="#ff851b" />
        <circle cx="521" cy="61" r="12" fill="#ff851b" />
        <circle cx="521" cy="61" r="65" fill="#ff851b20" stroke="#ff851b" />
      </svg>
      <strong>
        <MapPin />
        MoveWise
      </strong>
      <small>Scoring concept</small>
    </div>
  );
}
export function Preview({
  project: p,
  detail = false,
}: {
  project: Project;
  detail?: boolean;
}) {
  const image =
    p.slug === "semaphore" && !detail
      ? "coast.webp"
      : "projects/" + p.slug + ".webp";
  const caption =
    p.slug === "semaphore"
      ? detail
        ? "Flare dashboard"
        : "Project artwork"
      : p.slug === "movewise"
        ? "Route illustration"
        : p.slug === "playlist-agent"
          ? "Private alpha entrance"
          : p.slug === "life-os"
            ? "Sign-in screen"
            : p.slug === "operator"
              ? "Main menu"
              : "Public prototype";
  return (
    <figure className="product">
      {p.slug === "movewise" ? (
        <Scoring />
      ) : (
        <Image
          loading="eager"
          width={1360}
          height={765}
          src={"/images/" + image}
          unoptimized
          alt={p.name + " · " + caption}
        />
      )}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
export function Actions({
  project: p,
  detail = false,
}: {
  project: Project;
  detail?: boolean;
}) {
  return (
    <div className="actions">
      {!detail && (
        <Link href={"/projects/" + p.slug} className="action">
          Case study
          <ArrowRight size={17} />
        </Link>
      )}
      {p.github && (
        <a
          href={p.github}
          className="action muted"
          target="_blank"
          rel="noreferrer"
        >
          <CodeXml size={17} />
          GitHub
        </a>
      )}
      {p.demo &&
        (p.demo === "/" ? (
          <Link href="/" className="action muted">
            {p.demoLabel}
            <ArrowRight size={17} />
          </Link>
        ) : (
          <a
            href={p.demo}
            target="_blank"
            rel="noreferrer"
            className="action muted"
          >
            {p.demoLabel}
            <ArrowUpRight size={17} />
          </a>
        ))}
    </div>
  );
}
export function Diagram({ steps }: { steps: string[] }) {
  return (
    <ol className="pipeline">
      {steps.map((step, i) => (
        <li key={step}>
          {i !== 0 && <ChevronRight size={14} />}
          <span>{step}</span>
        </li>
      ))}
    </ol>
  );
}
