"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ScanLine, RotateCcw, Crosshair } from "lucide-react";
import { modules, camera, type Module, type SceneState } from "@/data/loadout";
import { usePreferences } from "../Console";
import { Caption } from "../ui";
import SplineScene from "./SplineScene";

function useInspection(quiet: boolean) {
  const [state, change] = useState<SceneState>("idle");
  const selection =
    modules.find((item) => item.id + "-inspection" === state) ?? null;
  const [glance, setGlance] = useState(false);
  useEffect(() => {
    if (state !== "return-to-overview") return;
    const delay = setTimeout(() => change("idle"), 650);
    return () => clearTimeout(delay);
  }, [state]);
  useEffect(() => {
    if (!selection) return;
    function back(e: KeyboardEvent) {
      if (e.key === "Escape" && !document.querySelector("dialog[open]")) {
        e.stopImmediatePropagation();
        change("return-to-overview");
      }
    }
    window.addEventListener("keydown", back, true);
    return () => window.removeEventListener("keydown", back, true);
  }, [selection]);
  useEffect(() => {
    if (quiet || state !== "idle") return;
    let reset: ReturnType<typeof setTimeout>;
    const interval = setInterval(() => {
      if (!document.hidden) {
        setGlance(true);
        reset = setTimeout(() => setGlance(false), 2600);
      }
    }, 25000);
    return () => {
      clearInterval(interval);
      clearTimeout(reset);
    };
  }, [state, quiet]);
  function select(item: Module | null) {
    setGlance(false);
    change(item ? `${item.id}-inspection` : "return-to-overview");
  }
  return { state, selection, select, glance: glance && !quiet && !selection };
}

export default function Inspector() {
  const { quiet } = usePreferences();
  const { state, selection, select, glance } = useInspection(quiet);
  const [ready, setReady] = useState(false);
  const { view, x, y, zoom } = camera(selection);
  const current = glance ? "wrist" : view;
  const Icon = selection?.Icon ?? Crosshair;
  // Center the pack, and leave room above the wrist to see the visor.
  const position =
    view === "rear" ? 51 : view === "wrist" ? 59 : 50 + (y - 50) * 0.56;
  return (
    <div className="inspector" data-inspecting={!!selection}>
      <div className="modules" role="group" aria-label="Equipment regions">
        {modules.map((item) => (
          <button
            key={item.id}
            aria-pressed={item === selection}
            onClick={() => select(item)}
          >
            <item.Icon size={22} strokeWidth={1.7} />
            <span>
              {item.part}
              <small>{item.topic}</small>
            </span>
          </button>
        ))}
      </div>
      <div className="viewer">
        <div className="stage">
          <span className="floor-circle" aria-hidden />
          <div
            className="camera"
            style={{
              transform: `translate(${(50 - x) * zoom}%,${(50 - y) * zoom + position - 50}%) scale(${zoom})`,
              opacity: ready ? 0 : 1,
            }}
          >
            {(["front", "rear", "wrist"] as const).map((pose) =>
              pose !== "front" && quiet && pose !== current ? null : (
                <Image
                  key={pose}
                  unoptimized
                  width={1024}
                  height={1536}
                  src={"/images/" + pose + ".webp"}
                  alt={
                    pose === current
                      ? "Operator — " +
                        (pose === "wrist"
                          ? "checking wrist device"
                          : pose + " view")
                      : ""
                  }
                  loading={pose === "front" ? "eager" : "lazy"}
                  style={{ opacity: pose === current ? 1 : 0 }}
                />
              ),
            )}
          </div>
          {process.env.NEXT_PUBLIC_SPLINE_SCENE_URL && !quiet && (
            <div className="spline">
              <SplineScene state={state} onReady={setReady} />
            </div>
          )}
          {!selection &&
            !glance &&
            modules.map((item) => (
              <button
                key={item.id}
                aria-label={"Inspect " + item.part}
                title={item.part + " · " + item.topic}
                tabIndex={-1}
                className="pin"
                style={{ left: item.x + "%", top: item.y + "%" }}
                onClick={() => select(item)}
              >
                <i />
              </button>
            ))}
          {selection && (
            <>
              <div
                className="target"
                style={{ top: position + "%" }}
                key={selection.id}
                aria-hidden
              />
              <span
                className="leader"
                style={{ top: position + "%" }}
                aria-hidden
              />
            </>
          )}
        </div>
        <span className="view-mode">
          {selection ? view + " view" : "Overview"}
        </span>
        {selection && (
          <button className="reset" onClick={() => select(null)}>
            <RotateCcw size={15} />
            Overview
          </button>
        )}
      </div>
      <aside className="spec" aria-live="polite">
        <Caption>{selection ? "Module intel" : "Operator scan"}</Caption>
        <motion.div
          key={state === "return-to-overview" ? "idle" : state}
          initial={quiet || !selection ? false : { opacity: 1, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="schematic">
            <span />
            <Icon size={50} strokeWidth={1.35} />
          </div>
          <small className="index accent">
            {selection?.topic ?? "Jeremiah Sosa"}
          </small>
          <h2>{selection?.part ?? "Inspect operator"}</h2>
          <p>
            {selection?.body ??
              "Select an orange marker or choose a piece of equipment to explore my background, projects and engineering tools."}
          </p>
          {selection ? (
            <>
              <div className="tags">
                {selection.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <Link className="action" href={selection.href}>
                {selection.action}
                <ArrowRight size={18} />
              </Link>
            </>
          ) : (
            <button className="action" onClick={() => select(modules[0])}>
              <ScanLine size={18} />
              Start inspection
            </button>
          )}
        </motion.div>
      </aside>
    </div>
  );
}
