import { describe, it, expect } from "vitest";
import { projects } from "../../src/data/projects";
import { modules, camera } from "../../src/data/loadout";
import { navigation } from "../../src/data/navigation";
import { skills } from "../../src/data/skills";
import { objectives } from "../../src/data/objectives";
import { existsSync } from "node:fs";
describe("content relationships", () => {
  it("keeps unique case studies, screenshots and safe external links", () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    for (const p of projects) {
      if (p.github) expect(new URL(p.github).hostname).toBe("github.com");
      if (p.demo)
        expect(p.demo === "/" || new URL(p.demo).protocol === "https:").toBe(
          true,
        );
      if (p.slug !== "movewise")
        expect(existsSync("public/images/projects/" + p.slug + ".webp")).toBe(
          true,
        );
    }
  });
  it("resolves all module, skill and objective destinations", () => {
    const routes = new Set([
      ...navigation.map((n) => n.href),
      ...projects.map((p) => "/projects/" + p.slug),
    ]);
    for (const path of [...modules, ...objectives]
      .map((m) => m.href)
      .concat(skills.map((s) => "/projects/" + s.example)))
      expect(routes.has(path.split("#")[0])).toBe(true);
  });
  it("maps every module and resets the inspection camera", () => {
    expect(new Set(modules.map((m) => m.id)).size).toBe(8);
    for (const item of modules) {
      const { view, x, y, zoom } = camera(item);
      expect(zoom).toBeGreaterThan(1);
      expect(x).toBeGreaterThan(0);
      expect(y).toBeLessThan(100);
      expect(view).toBe(
        item.id === "wrist"
          ? "wrist"
          : item.id === "rear-loadout"
            ? "rear"
            : "front",
      );
    }
    expect(camera(null)).toEqual({ view: "front", zoom: 1, x: 50, y: 50 });
  });
});
