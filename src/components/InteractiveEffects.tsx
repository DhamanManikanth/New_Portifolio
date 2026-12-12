"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Film,
  Image as ImageIcon,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

let globalSoundEnabled = true;

function playSfx(type: "click" | "select") {
  if (typeof window === "undefined" || !globalSoundEnabled) return;
  try {
    const src =
      type === "select" ? "/sounds/sfx-select.wav" : "/sounds/sfx-click.wav";
    const audio = new Audio(src);
    audio.volume = type === "select" ? 0.45 : 0.35;
    void audio.play().catch(() => {
      // Ignore autoplay blocks before first user gesture
    });
  } catch {
    // Ignore audio errors on unsupported environments
  }
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  marqueeLabel: string;
}

export interface VideoReelItem {
  id: string;
  title: string;
  category: string;
  src: string;
  poster: string;
  tag: string;
}

export interface VisualItem {
  id: string;
  title: string;
  category: string;
  src: string;
}

export interface ToolkitItem {
  id: string;
  title: string;
  summary: string;
  phase1: string;
  phase2: string;
  chips: string[];
  highlightTitle: string;
}

export interface RecognitionItem {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  issuer: string;
  href: string;
  image: string;
  badgeText?: string;
}

/**
 * CursorGlow:
 * Subtle cursor-following radial glow on the obsidian canvas.
 */
export function CursorGlow() {
  const [pos, setPos] = useState({ x: -500, y: -500 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");

    if (reducedMotion.matches || !finePointer.matches) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
    let frameId = 0;
    const handleMouseMove = (e: MouseEvent) => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        setPos({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
      style={{
        background: `radial-gradient(460px circle at ${pos.x}px ${pos.y}px, rgba(255, 59, 48, 0.08), rgba(255, 255, 255, 0.03) 45%, transparent 75%)`,
      }}
    />
  );
}

/**
 * RevealSection:
 * Smooth IntersectionObserver scroll reveal.
 */
export function RevealSection({
  children,
  id,
  className = "",
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={`reveal-section ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </section>
  );
}

/**
 * Navbar:
 * Reference-video minimalist bar with a stark white MENU button
 * that opens a full-screen overlay where hovered links turn crimson red (#FF3B30).
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    globalSoundEnabled = next;
    if (next) playSfx("click");
  };

  const navItems = [
    { label: "HOME", href: "#" },
    { label: "WORKS", href: "#work" },
    { label: "EXPERIENCE", href: "#experience" },
    { label: "TOOLKIT", href: "#toolkit" },
    { label: "PROCESS", href: "#process" },
    { label: "CONTACT", href: "#contact" },
  ];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Global UI sound delegation for every interactive link/button across the site
  useEffect(() => {
    let lastHoverTime = 0;
    let lastHoverEl: Element | null = null;

    const handleGlobalClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a, button");
      if (!target || target.getAttribute("data-sfx") === "custom") return;
      playSfx("click");
    };

    const handleGlobalHover = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a, button");
      if (!target || target === lastHoverEl || target.getAttribute("data-sfx") === "custom") {
        return;
      }
      const now = Date.now();
      if (now - lastHoverTime < 90) return;
      lastHoverTime = now;
      lastHoverEl = target;
      playSfx("select");
    };

    document.addEventListener("click", handleGlobalClick, { passive: true });
    document.addEventListener("mouseover", handleGlobalHover, { passive: true });
    return () => {
      document.removeEventListener("click", handleGlobalClick);
      document.removeEventListener("mouseover", handleGlobalHover);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090B]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a
            href="#"
            className="font-display text-xl font-extrabold uppercase tracking-wider text-white sm:text-2xl"
          >
            DHAMAN<span className="text-[#FF3B30]">.</span>
          </a>

          {/* Desktop subtle inline links */}
          <nav className="hidden items-center gap-7 md:flex">
            {navItems.slice(1).map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8E8E98] transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Sound Toggle + Stark white MENU button */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              data-sfx="custom"
              onClick={toggleSound}
              aria-label={soundOn ? "Mute UI sounds" : "Enable UI sounds"}
              title={soundOn ? "UI Sound: On" : "UI Sound: Off"}
              className="inline-flex items-center gap-1.5 border border-white/15 bg-[#111114] px-2.5 py-1.5 font-label text-[10px] font-bold uppercase tracking-wider text-[#8E8E98] transition-colors hover:border-white/40 hover:text-white"
            >
              {soundOn ? (
                <Volume2 className="h-3.5 w-3.5 text-[#FF3B30]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">{soundOn ? "SFX" : "MUTE"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx("click");
                setMenuOpen(true);
              }}
              className="bg-white px-4 py-1.5 font-label text-[11px] font-bold uppercase tracking-[0.16em] text-[#09090B] transition-colors hover:bg-[#FF3B30] hover:text-white"
            >
              MENU
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Overlay Menu (matching 01:08-01:10 in reference video) */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#09090B]/98 px-6 py-6 backdrop-blur-xl sm:px-10"
        >
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
            <span className="font-display text-xl font-extrabold uppercase tracking-wider text-white sm:text-2xl">
              DHAMAN<span className="text-[#FF3B30]">.</span>
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-1.5 bg-white px-4 py-1.5 font-label text-[11px] font-bold uppercase tracking-[0.16em] text-[#09090B] transition-colors hover:bg-[#FF3B30] hover:text-white"
            >
              CLOSE <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <nav className="group/nav mx-auto flex flex-col items-center justify-center gap-2 text-center">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-white/45 transition-all duration-200 hover:scale-105 hover:!text-[#FF3B30] group-hover/nav:text-white/25 sm:text-7xl"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mx-auto flex w-full max-w-7xl items-center justify-between border-t border-white/10 pt-4 font-label text-[11px] uppercase tracking-[0.18em] text-[#8E8E98]">
            <span>HYDERABAD, INDIA</span>
            <span>© 2026 DHAMAN MANIKANTH</span>
          </div>
        </div>
      )}
    </>
  );
}

/**
 * WorkShowcase:
 * 2-column Selected Work grid matching reference video (hover marquee + VIEW PROJECT pill),
 * plus tabbed AI Reels & Brand Visuals vault with compact lightbox modal.
 */
export function WorkShowcase({
  projects,
  reels,
  visuals,
}: {
  projects: ProjectItem[];
  reels: VideoReelItem[];
  visuals: VisualItem[];
}) {
  const [activeTab, setActiveTab] = useState<"reels" | "visuals">("reels");
  const [modalMedia, setModalMedia] = useState<{
    type: "video" | "image";
    src: string;
    title: string;
    category: string;
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalMedia(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      {/* 2-Column Selected Work Grid */}
      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2">
        {projects.map((project) => {
          const rawUrl = project.videoUrl.trim();
          const isLocalVideo = rawUrl.startsWith("/videos/");
          const isExternal = rawUrl.startsWith("http");

          const cardInner = (
            <div className="group cursor-pointer">
              {/* Image / Video Preview Container */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#111114]">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent" />

                {/* Hover Marquee Strip (matching 00:12-00:14 in reference video) */}
                <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden bg-white py-1.5 text-[#09090B] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="animate-marquee flex items-center gap-6 whitespace-nowrap font-label text-[11px] font-bold uppercase tracking-[0.2em]">
                    <span>{project.marqueeLabel}</span>
                    <span>•</span>
                    <span>{project.marqueeLabel}</span>
                    <span>•</span>
                    <span>{project.marqueeLabel}</span>
                    <span>•</span>
                    <span>{project.marqueeLabel}</span>
                  </div>
                </div>

                {/* Floating VIEW PROJECT / WATCH REEL Pill */}
                <div className="absolute left-5 top-5 inline-flex items-center gap-1.5 bg-white px-3 py-1.5 font-label text-[10px] font-bold uppercase tracking-[0.16em] text-[#09090B] opacity-0 transition-all duration-300 group-hover:opacity-100">
                  {isLocalVideo ? "WATCH REEL" : "VIEW PROJECT"}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </div>

              {/* Card Metadata */}
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white transition-colors group-hover:text-[#FF3B30]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#8E8E98]">
                    {project.description}
                  </p>
                </div>
                <span className="shrink-0 border border-white/15 px-2.5 py-1 font-label text-[10px] font-semibold uppercase tracking-wider text-[#8E8E98]">
                  {project.category}
                </span>
              </div>
            </div>
          );

          if (isLocalVideo) {
            return (
              <button
                key={project.id}
                type="button"
                onClick={() =>
                  setModalMedia({
                    type: "video",
                    src: rawUrl,
                    title: project.title,
                    category: project.category,
                  })
                }
                className="w-full text-left"
              >
                {cardInner}
              </button>
            );
          }

          if (isExternal) {
            return (
              <a
                key={project.id}
                href={rawUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                {cardInner}
              </a>
            );
          }

          return <div key={project.id}>{cardInner}</div>;
        })}
      </div>

      {/* Creative Archive Vault (9 AI Reels & 5 Brand Visuals) */}
      <div className="mt-20 border-t border-white/10 pt-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF3B30]">
              CREATIVE ARCHIVE
            </p>
            <h3 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
              AI VIDEO REELS &amp; POSTERS
            </h3>
          </div>

          <div className="inline-flex border border-white/15 bg-[#111114] p-1">
            <button
              type="button"
              onClick={() => {
                playSfx("click");
                setActiveTab("reels");
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 font-label text-[11px] font-bold uppercase tracking-wider transition-colors ${
                activeTab === "reels"
                  ? "bg-white text-[#09090B]"
                  : "text-[#8E8E98] hover:text-white"
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              AI REELS ({reels.length})
            </button>
            <button
              type="button"
              onClick={() => {
                playSfx("click");
                setActiveTab("visuals");
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 font-label text-[11px] font-bold uppercase tracking-wider transition-colors ${
                activeTab === "visuals"
                  ? "bg-white text-[#09090B]"
                  : "text-[#8E8E98] hover:text-white"
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" />
              POSTERS &amp; DESIGN ({visuals.length})
            </button>
          </div>
        </div>

        {activeTab === "reels" ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reels.map((reel) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => {
                  playSfx("click");
                  setModalMedia({
                    type: "video",
                    src: reel.src,
                    title: reel.title,
                    category: reel.category,
                  });
                }}
                className="group overflow-hidden border border-white/10 bg-[#111114] text-left transition-colors hover:border-[#FF3B30]/70"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  <img
                    src={reel.poster}
                    alt={reel.title}
                    className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <span className="absolute left-3 top-3 bg-[#09090B]/85 px-2.5 py-0.5 font-label text-[10px] font-bold uppercase tracking-wider text-white">
                    {reel.tag}
                  </span>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-10 w-10 items-center justify-center bg-white text-[#09090B] transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#FF3B30] group-hover:text-white">
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-label text-[10px] font-semibold uppercase tracking-wider text-[#FF3B30]">
                    {reel.category}
                  </p>
                  <h4 className="mt-1 font-display text-lg font-bold uppercase tracking-wide text-white">
                    {reel.title}
                  </h4>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visuals.map((item) => (
              <button
                key={item.id}
                type="button"
                data-sfx="custom"
                onClick={() => {
                  playSfx("click");
                  setModalMedia({
                    type: "image",
                    src: item.src,
                    title: item.title,
                    category: item.category,
                  });
                }}
                className="group overflow-hidden border border-white/10 bg-[#111114] text-left transition-colors hover:border-[#FF3B30]/70"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="font-label text-[10px] font-semibold uppercase tracking-wider text-[#FF3B30]">
                    {item.category}
                  </p>
                  <h4 className="mt-1 font-display text-lg font-bold uppercase tracking-wide text-white">
                    {item.title}
                  </h4>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Compact Easy-to-View Modal */}
      {modalMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalMedia.title}
          onClick={() => setModalMedia(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden border border-white/20 bg-[#111114]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div>
                <p className="font-label text-[10px] font-semibold uppercase tracking-wider text-[#FF3B30]">
                  {modalMedia.category}
                </p>
                <h4 className="font-display text-lg font-bold uppercase text-white">
                  {modalMedia.title}
                </h4>
              </div>
              <button
                type="button"
                aria-label="Close viewer"
                onClick={() => setModalMedia(null)}
                className="flex h-8 w-8 items-center justify-center bg-white text-[#09090B] transition-colors hover:bg-[#FF3B30] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center justify-center bg-black p-3">
              {modalMedia.type === "video" ? (
                <video
                  src={modalMedia.src}
                  controls
                  playsInline
                  autoPlay
                  className="max-h-[55vh] w-full object-contain"
                />
              ) : (
                <img
                  src={modalMedia.src}
                  alt={modalMedia.title}
                  className="max-h-[55vh] w-auto object-contain"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/**
 * ToolkitSwitcher:
 * Matches 00:15-00:21 in the reference video:
 * Left list with `¬` active indicator, right-side live preview panel.
 */
export function ToolkitSwitcher({ items }: { items: ToolkitItem[] }) {
  const [activeId, setActiveId] = useState(items[0].id);
  const active = items.find((i) => i.id === activeId) ?? items[0];

  return (
    <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left Interactive List */}
      <div className="flex flex-col justify-between gap-6 lg:col-span-6">
        <div className="space-y-2">
          {items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                data-sfx="custom"
                onClick={() => {
                  playSfx("select");
                  setActiveId(item.id);
                }}
                onMouseEnter={() => {
                  if (item.id !== activeId) {
                    setActiveId(item.id);
                    playSfx("select");
                  }
                }}
                className={`block w-full text-left font-display text-3xl font-extrabold uppercase tracking-tight transition-colors sm:text-4xl ${
                  isActive
                    ? "text-white"
                    : "text-white/30 hover:text-white/70"
                }`}
              >
                {isActive && (
                  <span className="mr-2 text-[#FF3B30]">¬</span>
                )}
                {item.title}
              </button>
            );
          })}
        </div>

        {/* Bottom Description Box */}
        <div className="border border-white/10 bg-[#111114] p-5">
          <p className="text-sm leading-relaxed text-[#C4C4CC]">
            {active.summary}
          </p>
          <div className="mt-4 flex flex-wrap gap-4 border-t border-white/10 pt-3 font-label text-[11px] uppercase tracking-wider text-[#8E8E98]">
            <span>{active.phase1}</span>
            <span>·</span>
            <span>{active.phase2}</span>
          </div>
        </div>
      </div>

      {/* Right Interactive Preview Panel */}
      <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden border border-white/10 bg-gradient-to-br from-[#141418] via-[#0D0D10] to-[#1A0D0D] p-7 lg:col-span-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#FF3B30]/15 blur-[80px]"
        />
        <div className="relative">
          <span className="inline-block border border-white/15 bg-white/5 px-3 py-1 font-label text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF3B30]">
            ACTIVE STACK
          </span>
          <h3 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
            {active.highlightTitle}
          </h3>
        </div>

        <div className="relative mt-8 flex flex-wrap gap-2.5">
          {active.chips.map((chip) => (
            <span
              key={chip}
              className="border border-white/15 bg-[#09090B]/90 px-3.5 py-2 font-label text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#FF3B30]"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * RecognitionList:
 * Clean hairline rows with hover certificate preview matching 00:54 of the reference video.
 */
export function RecognitionList({ items }: { items: RecognitionItem[] }) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
      {items.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setHoveredId(item.id)}
          onMouseLeave={() => setHoveredId(null)}
          className="group relative grid grid-cols-1 items-center gap-4 py-6 transition-colors hover:bg-white/[0.02] md:grid-cols-12"
        >
          <div className="font-label text-xs font-bold uppercase tracking-[0.18em] text-[#8E8E98] md:col-span-2">
            {item.year}
          </div>

          <div className="md:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <h4 className="font-display text-xl font-bold uppercase tracking-wide text-white transition-colors group-hover:text-[#FF3B30] sm:text-2xl">
                {item.title}
              </h4>
              {item.badgeText && (
                <span className="bg-[#FF3B30] px-2 py-0.5 font-label text-[10px] font-bold uppercase tracking-wider text-white">
                  {item.badgeText}
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-[#8E8E98]">{item.subtitle}</p>
          </div>

          <div className="flex items-center justify-between gap-3 md:col-span-3 md:justify-end">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-white/80">
              {item.issuer}
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#FF3B30] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>

          {/* Floating Certificate Thumbnail Preview on Hover (Desktop) */}
          {hoveredId === item.id && (
            <div className="pointer-events-none absolute right-12 top-1/2 z-20 hidden w-44 -translate-y-1/2 overflow-hidden border border-white/25 bg-[#09090B] shadow-2xl lg:block">
              <img
                src={item.image}
                alt={item.title}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          )}
        </a>
      ))}
    </div>
  );
}
