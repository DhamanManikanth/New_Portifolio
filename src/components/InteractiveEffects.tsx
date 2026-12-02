"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Film, Image as ImageIcon, Play, X } from "lucide-react";

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  videoUrl: string;
  thumbnail?: string;
  bottomGradient: string;
  bottomText: string;
  borderGlow: string;
  accentLabel: string;
  durationOrTag: string;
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

/**
 * CursorGlow:
 * Renders a subtle radial glow that follows the user's cursor.
 * Automatically disabled if the user prefers reduced motion or uses a coarse pointer (touch).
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
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      style={{
        background: `radial-gradient(500px circle at ${pos.x}px ${pos.y}px, rgba(124, 92, 255, 0.12), rgba(56, 189, 248, 0.05) 45%, transparent 75%)`,
      }}
    />
  );
}

/**
 * RevealSection:
 * Wraps each section and triggers a smooth fade-up reveal when it enters the viewport.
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

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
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
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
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
 * TiltCard:
 * Applies a subtle 3D perspective tilt on hover for project cards.
 * Respects prefers-reduced-motion.
 */
export function TiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -4.5;
    const rotateY = ((x - centerX) / centerX) * 4.5;

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`
    );
  };

  const handleMouseLeave = () => {
    setTransform(
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
    );
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform }}
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Navbar:
 * Sticky blurred header matching the dark glassmorphic reference screenshots.
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "WORK", href: "#work" },
    { label: "PROCESS", href: "#process" },
    { label: "ABOUT", href: "#about" },
    { label: "CONTACT", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#06060C]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        {/* Logo */}
        <a
          href="#"
          className="font-display text-lg font-extrabold tracking-wider text-white transition-opacity hover:opacity-85 sm:text-xl"
        >
          DHAMAN<span className="text-[#7C5CFF]">.</span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs font-medium tracking-[0.16em] text-[#9A9AB2] transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Hire me CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#9D7BFF] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#06060C] shadow-[0_0_24px_rgba(124,92,255,0.45)] transition-all hover:scale-[1.03] hover:shadow-[0_0_32px_rgba(124,92,255,0.65)]"
          >
            HIRE ME
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-white md:hidden"
          >
            <span className="sr-only">Toggle navigation</span>
            <div className="flex flex-col gap-1.5">
              <span
                className={`block h-0.5 w-4 bg-current transition-transform ${
                  menuOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-4 bg-current transition-opacity ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-4 bg-current transition-transform ${
                  menuOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <nav className="border-t border-white/[0.08] bg-[#0B0B16]/95 px-5 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-xs font-semibold tracking-[0.16em] text-[#9A9AB2] transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

/**
 * WorkShowcase:
 * Renders the featured project cards (matching the dark glassmorphic + gradient-panel reference)
 * plus a tabbed AI Video Reels & Brand Visuals gallery with an interactive lightbox modal.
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
      {/* Main Featured Projects Grid */}
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const rawUrl = project.videoUrl.trim();
          const isLocalVideo = rawUrl.startsWith("/videos/");
          const isExternal = rawUrl.startsWith("http");

          const cardInner = (
            <div
              className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-[#0A0A14]/90 backdrop-blur-md transition-all duration-300 ${project.borderGlow}`}
            >
              {/* Top Dark Video / Poster Frame */}
              <div className="relative aspect-video w-full overflow-hidden bg-[#06060C]">
                {project.thumbnail && (
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-75"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#06060C]/90 via-[#06060C]/30 to-[#06060C]/50" />

                <div className="absolute inset-0 flex flex-col justify-between p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur-md">
                      {project.accentLabel}
                    </span>
                    <span className="rounded-full border border-white/10 bg-black/50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[#9A9AB2] backdrop-blur-md">
                      {project.durationOrTag}
                    </span>
                  </div>

                  {/* Center Play Button */}
                  <div className="flex items-center justify-center">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md transition-all duration-300 ${
                        rawUrl
                          ? "group-hover:scale-110 group-hover:border-[#7C5CFF] group-hover:bg-[#7C5CFF]/80"
                          : "opacity-75"
                      }`}
                    >
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </div>
                  </div>

                  <div className="h-1" />
                </div>
              </div>

              {/* Bottom Vibrant Gradient Panel */}
              <div
                className={`flex flex-1 flex-col justify-between bg-gradient-to-br p-5 ${project.bottomGradient} ${project.bottomText}`}
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider opacity-80">
                    {project.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-extrabold leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium leading-relaxed opacity-85 sm:text-sm">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-current/15 pt-3 text-[11px] font-extrabold uppercase tracking-wider">
                  <span>
                    {isLocalVideo
                      ? "WATCH REEL"
                      : isExternal
                        ? "WATCH / VISIT"
                        : "LINK COMING SOON"}
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </div>
            </div>
          );

          if (isLocalVideo) {
            return (
              <TiltCard key={project.id} className="h-full">
                <button
                  type="button"
                  onClick={() =>
                    setModalMedia({
                      type: "video",
                      src: rawUrl,
                      title: project.title,
                      category: project.category,
                    })
                  }
                  className="h-full w-full text-left cursor-pointer"
                >
                  {cardInner}
                </button>
              </TiltCard>
            );
          }

          if (isExternal) {
            return (
              <TiltCard key={project.id} className="h-full">
                <a
                  href={rawUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full cursor-pointer"
                >
                  {cardInner}
                </a>
              </TiltCard>
            );
          }

          return (
            <TiltCard key={project.id} className="h-full">
              <div className="h-full cursor-default">{cardInner}</div>
            </TiltCard>
          );
        })}
      </div>

      {/* Interactive Reels & Visuals Archive */}
      <div className="mt-20">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7C5CFF]">
              Portfolio Vault
            </p>
            <h3 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl">
              AI Video Reels &amp; Brand Visuals
            </h3>
          </div>

          <div className="inline-flex rounded-full border border-white/10 bg-[#0D0D1A] p-1">
            <button
              type="button"
              onClick={() => setActiveTab("reels")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === "reels"
                  ? "bg-gradient-to-r from-[#7C5CFF] to-[#9D7BFF] text-[#06060C] shadow-[0_0_16px_rgba(124,92,255,0.4)]"
                  : "text-[#9A9AB2] hover:text-white"
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              AI Reels ({reels.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("visuals")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === "visuals"
                  ? "bg-gradient-to-r from-[#7C5CFF] to-[#9D7BFF] text-[#06060C] shadow-[0_0_16px_rgba(124,92,255,0.4)]"
                  : "text-[#9A9AB2] hover:text-white"
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" />
              Posters &amp; Design ({visuals.length})
            </button>
          </div>
        </div>

        {/* Reels Grid */}
        {activeTab === "reels" ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reels.map((reel) => (
              <button
                key={reel.id}
                type="button"
                onClick={() =>
                  setModalMedia({
                    type: "video",
                    src: reel.src,
                    title: reel.title,
                    category: reel.category,
                  })
                }
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D1A] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#7C5CFF]/60 hover:shadow-[0_0_30px_rgba(124,92,255,0.18)]"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  <img
                    src={reel.poster}
                    alt={reel.title}
                    className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06060C] via-transparent to-black/40" />
                  <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                    {reel.tag}
                  </span>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:border-[#7C5CFF] group-hover:bg-[#7C5CFF]">
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7C5CFF]">
                    {reel.category}
                  </p>
                  <h4 className="mt-1 font-display text-base font-bold text-white">
                    {reel.title}
                  </h4>
                </div>
              </button>
            ))}
          </div>
        ) : (
          /* Visuals / Posters Grid */
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visuals.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setModalMedia({
                    type: "image",
                    src: item.src,
                    title: item.title,
                    category: item.category,
                  })
                }
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D1A] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#2DD4BF]/60 hover:shadow-[0_0_30px_rgba(45,212,191,0.16)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06060C]/90 via-transparent to-transparent" />
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2DD4BF]">
                    {item.category}
                  </p>
                  <h4 className="mt-1 font-display text-base font-bold text-white">
                    {item.title}
                  </h4>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox / Video Modal */}
      {modalMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalMedia.title}
          onClick={() => setModalMedia(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0B0B14] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7C5CFF]">
                  {modalMedia.category}
                </p>
                <h4 className="font-display text-lg font-bold text-white">
                  {modalMedia.title}
                </h4>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setModalMedia(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex max-h-[78vh] items-center justify-center bg-black p-2 sm:p-4">
              {modalMedia.type === "video" ? (
                <video
                  src={modalMedia.src}
                  controls
                  playsInline
                  autoPlay
                  className="max-h-[70vh] w-full rounded-xl object-contain"
                />
              ) : (
                <img
                  src={modalMedia.src}
                  alt={modalMedia.title}
                  className="max-h-[72vh] w-auto rounded-xl object-contain"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
