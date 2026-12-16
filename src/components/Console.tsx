"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Volume2,
  VolumeX,
  Settings2,
  X,
  Menu,
  ScanLine,
  ArrowUp,
  ArrowDown,
  CornerDownLeft,
  ChevronLeft,
  Check,
} from "lucide-react";
import { navigation } from "@/data/navigation";
import { Emblem, Socials, Resume } from "./ui";
import { MotionConfig } from "motion/react";

const Preferences = createContext({ lite: false, quiet: false });
export const usePreferences = () => useContext(Preferences);
function Boot() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      if (
        sessionStorage.getItem("sosa-booted") ||
        localStorage.getItem("sosa-mode") === "lite" ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      const frame = requestAnimationFrame(() => {
        sessionStorage.setItem("sosa-booted", "1");
        setShow(true);
      });
      const end = setTimeout(() => setShow(false), 1150);
      function skip() {
        setShow(false);
      }
      window.addEventListener("keydown", skip, { once: true });
      return () => {
        cancelAnimationFrame(frame);
        clearTimeout(end);
        window.removeEventListener("keydown", skip);
      };
    } catch {
      return;
    }
  }, []);
  if (!show) return null;
  return (
    <div className="boot" onClick={() => setShow(false)}>
      <div className="radar">
        <i />
        <i />
        <i />
        <Emblem />
      </div>
      <span role="status">Initializing interface</span>
      <button onClick={() => setShow(false)}>
        Skip intro <CornerDownLeft size={14} />
      </button>
    </div>
  );
}
function play(ctx: AudioContext) {
  const tone = ctx.createOscillator(),
    gain = ctx.createGain(),
    now = ctx.currentTime;
  tone.frequency.setValueAtTime(780, now);
  tone.frequency.exponentialRampToValueAtTime(430, now + 0.08);
  gain.gain.setValueAtTime(0.035, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
  tone.connect(gain);
  gain.connect(ctx.destination);
  tone.start();
  tone.stop(now + 0.09);
}
export default function Console({ children }: { children: React.ReactNode }) {
  const path = usePathname(),
    home = path === "/";
  const [lite, setLite] = useState(false),
    // Defer ambient effects and optional scene imports until preferences are known.
    [reduced, setReduced] = useState(true),
    [audio, setAudio] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null),
    menu = useRef<HTMLDialogElement>(null),
    ctx = useRef<AudioContext | null>(null);
  const tone = useCallback(() => {
    try {
      ctx.current ??= new AudioContext();
      play(ctx.current);
    } catch {
      setAudio(false);
    }
  }, []);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    function pref() {
      setReduced(media.matches);
    }
    const frame = requestAnimationFrame(() => {
      pref();
      try {
        setLite(localStorage.getItem("sosa-mode") === "lite");
      } catch {}
    });
    media.addEventListener("change", pref);
    return () => {
      media.removeEventListener("change", pref);
      cancelAnimationFrame(frame);
      void ctx.current?.close();
      ctx.current = null;
    };
  }, []);
  useEffect(() => {
    if (!audio) return;
    function select(e: MouseEvent) {
      if (
        e.target instanceof Element &&
        e.target.closest("a,button") &&
        !e.target.closest(".sound")
      )
        tone();
    }
    document.addEventListener("click", select);
    return () => document.removeEventListener("click", select);
  }, [audio, tone]);
  useEffect(() => {
    menu.current?.close();
    function escape(e: KeyboardEvent) {
      if (
        e.key === "Escape" &&
        !document.querySelector("dialog[open]") &&
        !home &&
        !(
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement
        ) &&
        !document.querySelector("[data-inspecting=true]")
      )
        document.querySelector<HTMLAnchorElement>(".brand")?.click();
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [path, home]);
  function changeMode(val: boolean) {
    setLite(val);
    try {
      localStorage.setItem("sosa-mode", val ? "lite" : "full");
    } catch {}
  }
  const quiet = lite || reduced;
  return (
    <Preferences.Provider value={{ lite, quiet }}>
      <MotionConfig reducedMotion={quiet ? "always" : "user"}>
        <div
          className={
            "console " +
            (home ? "is-home" : "inside") +
            (path === "/loadout" ? " inspect-page" : "")
          }
          data-lite={lite}
        >
          <a className="skip" href="#content">
            Skip to content
          </a>
          <div className="environment" aria-hidden="true">
            <div className="space" />
            <div className="grain" />
            {!quiet && (
              <div className="dust">
                {Array.from({ length: 38 }, (_, i) => (
                  <i
                    key={i}
                    style={{
                      left: ((i * 37) % 99) + "%",
                      top: ((i * 53) % 97) + "%",
                      animationDelay: -i * 0.73 + "s",
                      animationDuration: 12 + (i % 12) + "s",
                    }}
                  />
                ))}
              </div>
            )}
          </div>
          <header className="topbar">
            <Link
              prefetch={false}
              href="/"
              className="brand"
              aria-label="Sosa operator interface — Main menu"
            >
              <Emblem />
              <b>SOSA</b>
              <span>{"//"}</span>
              <strong>Operator Interface</strong>
            </Link>
            <div className="controls">
              <span className="online">
                <i />
                System online
              </span>
              <button
                type="button"
                className="sound"
                aria-pressed={audio}
                aria-label={audio ? "Sound on" : "Sound off"}
                title="Interface sound"
                onClick={() => {
                  if (!audio) tone();
                  setAudio(!audio);
                }}
              >
                {audio ? <Volume2 /> : <VolumeX />}
                <span>Sound {audio ? "on" : "off"}</span>
              </button>
              <button
                aria-label={lite ? "Lite mode settings" : "Interface settings"}
                title="Settings"
                onClick={() => dialog.current?.showModal()}
              >
                <Settings2 />
                {lite && <span>Lite</span>}
              </button>
              <button
                className="menu-toggle"
                aria-label="Navigation menu"
                onClick={() => menu.current?.showModal()}
              >
                <Menu />
                <span>Menu</span>
              </button>
            </div>
          </header>
          <main id="content" tabIndex={-1} key={path}>
            {children}
          </main>
          <footer className="bottombar">
            {home ? (
              <div className="keys">
                <span>
                  <kbd>
                    <ArrowUp />
                  </kbd>
                  <kbd>
                    <ArrowDown />
                  </kbd>{" "}
                  Navigate
                </span>
                <span>
                  <kbd>
                    <CornerDownLeft />
                  </kbd>{" "}
                  Select
                </span>
              </div>
            ) : (
              <Link prefetch={false} className="home-link" href="/">
                <ChevronLeft size={16} />
                Main menu <kbd>Esc</kbd>
              </Link>
            )}
            {home ? (
              <Link prefetch={false} className="inspect-link" href="/loadout">
                <ScanLine size={20} />
                Inspect operator
              </Link>
            ) : (
              <span className="signature">
                Jeremiah Sosa <i>{"//"}</i> Software Engineer
              </span>
            )}
            <Socials />
          </footer>
          <dialog
            ref={dialog}
            aria-label="Interface settings"
            className="modal"
          >
            <div className="modal-head">
              <h2>Interface settings</h2>
              <button
                aria-label="Close settings"
                onClick={() => dialog.current?.close()}
              >
                <X />
              </button>
            </div>
            {["Full experience", "Lite mode"].map((n, i) => (
              <button
                className="option"
                key={n}
                aria-pressed={lite === !!i}
                onClick={() => changeMode(!!i)}
              >
                <span>
                  {n}
                  <small>
                    {i
                      ? "Static environment and reduced effects"
                      : "Atmospheric motion and scene transitions"}
                  </small>
                </span>
                {lite === !!i && <Check />}
              </button>
            ))}
            {reduced && <p>System motion reduction is active.</p>}
          </dialog>
          <dialog ref={menu} aria-label="Navigation" className="modal">
            <div className="modal-head">
              <h2>Main menu</h2>
              <button
                onClick={() => menu.current?.close()}
                aria-label="Close navigation"
              >
                <X />
              </button>
            </div>
            <nav>
              {navigation.map(({ name, href, Icon, label }) => (
                <Link
                  prefetch={false}
                  key={href}
                  href={href}
                  onClick={() => menu.current?.close()}
                  aria-current={path === href ? "page" : undefined}
                >
                  <Icon size={19} />
                  {name}
                  <small>{label}</small>
                </Link>
              ))}
            </nav>
            <Resume />
            <Link
              prefetch={false}
              href="/"
              className="home-link"
              onClick={() => menu.current?.close()}
            >
              <ChevronLeft size={17} />
              Home
            </Link>
          </dialog>
          <Boot />
        </div>
      </MotionConfig>
    </Preferences.Provider>
  );
}
