"use client";

import { useEffect, useEffectEvent, useRef } from "react";
import type { Application } from "@splinetool/runtime";

const sceneUrl = process.env.NEXT_PUBLIC_SPLINE_SCENE_URL?.trim();
const controls = [
  "idle",
  "wrist-inspection",
  "helmet-inspection",
  "chest-inspection",
  "shoulder-inspection",
  "gauntlet-inspection",
  "backpack-inspection",
  "rear-loadout-inspection",
  "boots-inspection",
  "return-to-overview",
];

type Props = { state: string; onReady: (ready: boolean) => void };

export default function SplineScene({ state, onReady }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const select = useRef<((name: string) => void) | null>(null);
  const report = useEffectEvent(onReady);
  const latestState = useEffectEvent(() => state);

  useEffect(() => {
    select.current?.(state);
  }, [state]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const url = sceneUrl;
    if (!canvas || !url || !window.WebGL2RenderingContext) {
      report(false);
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;
    let app: Application | undefined;
    let observer: IntersectionObserver | undefined;
    const timeout = window.setTimeout(release, 12_000);

    function release() {
      if (signal.aborted) return;
      controller.abort();
      window.clearTimeout(timeout);
      observer?.disconnect();
      select.current = null;
      if (canvas) canvas.style.visibility = "hidden";
      report(false);
      app?.dispose();
    }

    canvas.addEventListener("webglcontextlost", release, { signal });
    canvas.addEventListener("webglcontextcreationerror", release, { signal });

    async function initialize(surface: HTMLCanvasElement, source: string) {
      const { Application } = await import("@splinetool/runtime");
      if (signal.aborted) return;
      const scene = new Application(surface, {
        renderer: "webgl",
        renderMode: "auto",
        htmlContentMode: "none",
      });
      app = scene;
      if (signal.aborted) return scene.dispose();
      await scene.load(source, undefined, { signal, credentials: "omit" });
      if (signal.aborted) return;

      // Spline silently ignores an unknown target. Check every control before
      // hiding the stills so a partial export cannot strand the inspector.
      const events = scene.getSplineEvents()?.mouseDown;
      for (const name of controls) {
        const target = scene.findObjectByName(name);
        if (!target || !events?.[target.uuid]) return release();
      }
      window.clearTimeout(timeout);

      let visible = !document.hidden;
      let inView = true;
      select.current = (name) => {
        if (!visible || signal.aborted) return;
        try {
          scene.emitEvent("mouseDown", name);
        } catch {
          release();
        }
      };
      const syncVisibility = () => {
        if (signal.aborted) return;
        const next = inView && !document.hidden;
        if (visible === next) return;
        visible = next;
        if (!visible) return scene.stop();
        scene.play();
        select.current?.(latestState());
      };
      document.addEventListener("visibilitychange", syncVisibility, { signal });
      observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        syncVisibility();
      });
      observer.observe(surface);
      if (visible) select.current(latestState());
      else scene.stop();
      if (signal.aborted) return;
      surface.style.visibility = "visible";
      report(true);
    }

    void initialize(canvas, url).catch(release);
    return release;
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        width: "100%",
        height: "100%",
        display: "block",
        visibility: "hidden",
        pointerEvents: "none",
      }}
    />
  );
}
