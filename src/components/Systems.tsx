"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Cpu } from "lucide-react";
import { skills } from "@/data/skills";
import { projects } from "@/data/projects";
import { Caption } from "./ui";
export default function Systems() {
  const [index, set] = useState(0);
  const { category, Icon, example, items } = skills[index];
  const project = projects.find((p) => p.slug === example)!;
  return (
    <div className="split inventory">
      <div className="rail" role="group" aria-label="Technology categories">
        {skills.map(({ category, Icon }, i) => (
          <button
            key={category}
            aria-pressed={index === i}
            onClick={() => set(i)}
          >
            <Icon size={21} />
            {category}
            <ChevronRight size={16} />
          </button>
        ))}
      </div>
      <section key={index} className="panel tools" aria-live="polite">
        <div className="tool-head">
          <div>
            <div className="index accent">System // 0{index + 1}</div>
            <h2>{category}</h2>
          </div>
          <div className="circuit" aria-hidden>
            <Cpu size={27} />
            <svg
              viewBox="0 0 140 50"
              width="140"
              fill="none"
              stroke="currentColor"
            >
              <path d="M0 25H35L52 8H139M0 25H140M0 25H35L52 42H139" />
              <circle cx="52" cy="8" r="3" />
              <circle cx="77" cy="25" r="3" />
              <circle cx="52" cy="42" r="3" />
            </svg>
            <Icon size={34} />
          </div>
        </div>
        <ul>
          {items.map(([symbol, name, use, description]) => (
            <li key={name}>
              <b aria-hidden>{symbol}</b>
              <div>
                <h3>
                  {name}
                  <small>{use}</small>
                </h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
        <Caption>Related project</Caption>
        <Link className="related" href={"/projects/" + example}>
          {project.name}
          <ArrowUpRight size={18} />
        </Link>
      </section>
    </div>
  );
}
