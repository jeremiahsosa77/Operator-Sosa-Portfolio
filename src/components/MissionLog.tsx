"use client";
import { useState } from "react";
import Link from "next/link";
import { Target, CircleCheckBig, Flag, ArrowUpRight } from "lucide-react";
import { objectives } from "@/data/objectives";
const groups = ["All", "Active", "Completed", "Long-term"];
export default function MissionLog() {
  const [filter, set] = useState("All");
  return (
    <div className="log">
      <div className="filters" role="group" aria-label="Filter objectives">
        {groups.map((type) => (
          <button
            key={type}
            onClick={() => set(type)}
            aria-pressed={type === filter}
          >
            {type}
            <span>
              {
                objectives.filter((o) => type === "All" || o.status === type)
                  .length
              }
            </span>
          </button>
        ))}
      </div>
      <ul aria-live="polite">
        {objectives
          .filter((o) => filter === "All" || o.status === filter)
          .map((o) => {
            const Icon =
              o.status === "Completed"
                ? CircleCheckBig
                : o.status === "Active"
                  ? Target
                  : Flag;
            return (
              <li data-state={o.status} key={o.name}>
                <span className="index">
                  <Icon />
                  {o.status}
                </span>
                <div>
                  <small className="index">{o.category}</small>
                  <h2>{o.name}</h2>
                  <p>{o.detail}</p>
                </div>
                <Link href={o.href} aria-label={"Explore " + o.name}>
                  <ArrowUpRight size={22} />
                </Link>
              </li>
            );
          })}
      </ul>
    </div>
  );
}
