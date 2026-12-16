"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  ChevronRight,
  CodeXml,
  BrainCircuit,
  Cloud,
  ScanLine,
  MapPin,
} from "lucide-react";
import { profile } from "@/data/profile";
import { navigation } from "@/data/navigation";
import { Resume } from "./ui";
import { usePreferences } from "./Console";

function MainMenu() {
  const [active, set] = useState(0);
  const menu = useRef<HTMLElement>(null);
  useEffect(() => {
    const keys = (e: KeyboardEvent) => {
      const nav = menu.current;
      if (
        !nav ||
        document.querySelector("dialog[open],.boot") ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey
      )
        return;
      const links = nav.querySelectorAll("a");
      const bare =
        document.activeElement === document.body ||
        document.activeElement?.id === "content";
      if (!bare && !nav.contains(document.activeElement)) return;
      if (e.key === "Enter" && bare) {
        e.preventDefault();
        links[active].click();
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const index =
          (active + (e.key === "ArrowDown" ? 1 : -1) + links.length) %
          links.length;
        links[index].focus();
      }
    };
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, [active]);
  return (
    <nav aria-label="Main menu" className="main-nav" ref={menu}>
      {navigation.map(({ name, href, Icon, label }, i) => (
        <Link
          prefetch={false}
          className={i === active ? "selected" : ""}
          key={href}
          href={href}
          onPointerEnter={() => set(i)}
          onFocus={() => set(i)}
        >
          <Icon strokeWidth={1.8} aria-hidden />
          <b>{name}</b>
          <small>{label}</small>
          <ChevronRight
            className="chev"
            size={17}
            strokeWidth={2.5}
            aria-hidden
          />
        </Link>
      ))}
    </nav>
  );
}
function Trace({ wrist = false }: { wrist?: boolean }) {
  const trace = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const line = trace.current,
      section = line?.parentElement,
      home = line?.closest(".home");
    const model = home?.querySelector<HTMLElement>(".operator");
    if (!line || !home || !section || !model) return;
    function anchor() {
      if (!line || !section || !model) return;
      const rect = section.getBoundingClientRect(),
        figure = model.getBoundingClientRect();
      const x = figure.left + figure.width * (wrist ? 0.73 : 0.644),
        y = figure.top + figure.height * (wrist ? 0.416 : 0.18);
      const dist = y - (rect.top + 11);
      line.style.width = Math.max(0, rect.left - 8 - x) + "px";
      line.style.height = Math.max(1, Math.abs(dist)) + "px";
      line.style.transform = dist < 0 ? "scaleY(-1)" : "";
    }
    const observer = new ResizeObserver(anchor);
    for (const target of [home, section, model, section.parentElement!])
      observer.observe(target);
    return () => observer.disconnect();
  }, [wrist]);
  return (
    <div
      ref={trace}
      aria-hidden
      className={"trace " + (wrist ? "to-wrist" : "to-arm")}
    >
      <span />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path vectorEffect="non-scaling-stroke" d="M0 100 L22 100 72 0 100 0" />
      </svg>
    </div>
  );
}
export default function Home() {
  const { quiet } = usePreferences();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (quiet) return;
    const el = ref.current;
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !el) return;
      el.style.setProperty(
        "--offset",
        (event.clientX / window.innerWidth - 0.5) * 9 + "px",
      );
    }
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      el?.style.removeProperty("--offset");
    };
  }, [quiet]);
  return (
    <div className="home" ref={ref}>
      <div className="identity">
        <h1>Jeremiah Sosa</h1>
        <div className="role">
          <span />
          Software Engineer
        </div>
      </div>
      <div className="commands">
        <MainMenu />
        <Resume />
      </div>
      <Link
        prefetch={false}
        href="/loadout"
        className="operator"
        aria-label="Inspect operator loadout"
      >
        <span className="floor-circle" aria-hidden>
          <i />
        </span>
        <picture>
          <source
            media="(max-width:760px)"
            srcSet="/images/operator-mobile.webp"
          />
          <source
            media="(max-height:1050px)"
            srcSet="/images/operator-desktop.webp"
          />
          <Image
            loading="eager"
            fetchPriority="high"
            src="/images/front.webp"
            width={1024}
            height={1536}
            alt="Helmeted field engineer in graphite armor with a glowing wrist computer"
            unoptimized
          />
        </picture>
        <i className="watch-pulse" aria-hidden />
        <span className="mobile-scan">
          <ScanLine size={16} />
          Inspect
        </span>
      </Link>
      <aside className="intel" aria-label="Operator information">
        <section className="brief">
          <Trace />
          <h2 className="hud-label">
            <i />
            Operator brief
            <span />
          </h2>
          <p>{profile.intro}</p>
          <div className="location">
            <MapPin size={14} />
            San Antonio, TX
          </div>
          <div className="specialty">
            <h2>Specializations</h2>
            <ul>
              {[
                [CodeXml, "Full-stack development"],
                [BrainCircuit, "AI & machine learning"],
                [Cloud, "Cloud infrastructure"],
              ].map(([icon, label]) => {
                const Glyph = icon as typeof CodeXml;
                return (
                  <li key={String(label)}>
                    <Glyph size={21} strokeWidth={1.65} />
                    {String(label)}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
        <section className="feature">
          <Trace wrist />
          <h2 className="hud-label">
            <i />
            Featured project
            <span />
          </h2>
          <Link prefetch={false} href="/projects/semaphore">
            <Image
              loading="lazy"
              src="/images/coast-card.webp"
              alt=""
              width={1120}
              height={509}
              unoptimized
            />
            <div>
              <b>Semaphore</b> <small>Coastal forecasting</small>
            </div>
            <ArrowUpRight size={22} />
          </Link>
        </section>
      </aside>
    </div>
  );
}
