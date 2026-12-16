import Link from "next/link";
import { ArrowUpRight, Download, FileText, ArrowLeft } from "lucide-react";
import { profile } from "@/data/profile";
import { navigation } from "@/data/navigation";

export function Emblem() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 52"
      fill="currentColor"
      width="41"
      height="44"
    >
      <path d="M24 0 46 12v9l-8-4.4V16L24 8.5 10 16v4l36 10v10L24 52 2 40v-9l8 4.4v.6L24 43.5 38 36v-1L2 25V12z" />
      <path d="m16 18 8-4.5 8 4.5v4.3zM32 34l-8 4.5-8-4.5v-4.3z" />
    </svg>
  );
}
export function Socials() {
  return (
    <div className="socials">
      <a href={profile.github} target="_blank" rel="noreferrer">
        <svg
          viewBox="0 0 24 24"
          width="19"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.23.75-.53v-2.05c-3.06.67-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.6-1.22-1.6-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.39-1.2.7-1.47-2.44-.28-5-1.22-5-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.03 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.42 3.03-1.13 3.03-1.13.6 1.51.22 2.63.11 2.91.71.77 1.13 1.75 1.13 2.95 0 4.23-2.57 5.16-5.01 5.43.4.35.75 1.01.75 2.04v3.01c0 .3.2.64.76.53A11 11 0 0 0 12 1" />
        </svg>
        GitHub <ArrowUpRight size={15} />
      </a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer">
        <svg
          viewBox="0 0 24 24"
          width="18"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M2 2h20v20H2zM5 9h3v10H5zM6.5 4.4a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4M10 9h3v1.4Q14 8.7 16 8.7q3.5 0 3.5 4V19h-3v-5.6q0-2-1.6-2Q13 11.4 13 14v5h-3z"
          />
        </svg>
        LinkedIn <ArrowUpRight size={15} />
      </a>
    </div>
  );
}
export function Resume() {
  return (
    <a href={profile.resume} className="resume-link" download>
      <FileText size={19} />
      Download résumé
      <Download size={17} />
    </a>
  );
}
export function SectionTitle({ index }: { index: number }) {
  const { name, label, Icon } = navigation[index - 1];
  return (
    <div className="section-title">
      <Link href="/" className="back" aria-label="Return to main menu">
        <ArrowLeft size={20} />
      </Link>
      <Icon className="accent" size={31} />
      <h1>
        {name}{" "}
        <span>
          {"// "}
          {label}
        </span>
      </h1>
      <div className="ruler" />
      <span className="index">0{index} / 06</span>
    </div>
  );
}
export function Caption({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="caption">
      {children}
      <span />
    </h2>
  );
}
