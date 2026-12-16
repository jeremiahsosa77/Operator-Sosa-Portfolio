"use client";
import { useState } from "react";
import { motion } from "motion/react";
import {
  Waves,
  AudioLines,
  House,
  Activity,
  CalendarRange,
  ScanFace,
  ChevronRight,
} from "lucide-react";
import { projects } from "@/data/projects";
import { usePreferences } from "../Console";
import { Preview, Actions, Diagram } from "./Briefing";
import { Caption } from "../ui";
const symbols = [Waves, AudioLines, House, Activity, CalendarRange, ScanFace];
export default function Operations() {
  const [index, select] = useState(0);
  const p = projects[index];
  const { quiet } = usePreferences();
  return (
    <div className="operations split">
      <div className="rail" role="group" aria-label="Select project">
        {projects.map((item, i) => {
          const Icon = symbols[i];
          return (
            <button
              key={item.slug}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              <Icon />
              <span>
                {item.name}
                <small>{item.category}</small>
              </span>
              <ChevronRight size={17} />
            </button>
          );
        })}
      </div>
      <motion.article
        className="briefing panel"
        aria-live="polite"
        key={index}
        initial={quiet || index === 0 ? false : { opacity: 0.45, y: 9 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
      >
        <div className="preview-row">
          <Preview project={p} />
          <div>
            <div className="index accent">
              OP / 0{index + 1} &nbsp;·&nbsp; {p.status}
            </div>
            <h2>{p.name}</h2>
            <p>{p.description}</p>
            <div className="byline">{p.role}</div>
          </div>
        </div>
        <div className="tags">
          {p.stack.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <Caption>Architecture</Caption>
        <Diagram steps={p.architecture} />
        <Actions project={p} />
      </motion.article>
    </div>
  );
}
