"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Film, Image as ImageIcon, Play, X } from "lucide-react";

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  cardBg: string;
  cardText: string;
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
 * Subtle cursor-following radial tint. Disabled for reduced motion or touch.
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
        background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(168, 184, 255, 0.14), rgba(244, 124, 90, 0.08) 45%, transparent 75%)`,
      }}
    />
  );
}

/**
 * RevealSection:
 * Smooth IntersectionObserver scroll reveal for every section.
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
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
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
 * Subtle 3D perspective tilt on hover for project cards.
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

    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01, 1.01, 1.01)`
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
 * Sticky blurred Warm Ivory navbar with sharp Graphite borders.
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
    <header className="sticky top-0 z-50 border-b-2 border-[#202124] bg-[#F2EEE7]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        {/* Logo */}
        <a
          href="#"
          className="font-display text-xl font-extrabold tracking-tight text-[#202124] transition-opacity hover:opacity-80 sm:text-2xl"
        >
          DHAMAN<span className="text-[#F47C5A]">.</span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="font-label text-xs font-bold tracking-[0.16em] text-[#202124]/80 transition-colors hover:text-[#F47C5A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Hire me CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="editorial-shadow-sm inline-flex items-center justify-center border-2 border-[#202124] bg-[#F47C5A] px-4 py-2 font-label text-xs font-bold uppercase tracking-wider text-[#202124] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 sm:px-5"
          >
            Hire me
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="editorial-shadow-sm inline-flex h-9 w-9 items-center justify-center border-2 border-[#202124] bg-white text-[#202124] md:hidden"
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
        <nav className="border-t-2 border-[#202124] bg-[#F2EEE7] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2 font-label text-xs font-bold tracking-[0.16em] text-[#202124] transition-colors hover:bg-[#A8B8FF]/40"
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
 * Periwinkle & Coral rectangular project cards with sharp Graphite borders,
 * plus a tabbed AI Reels / Posters vault with a compact, easy-to-view modal.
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
      {/* Main Featured Projects Grid (Periwinkle & Coral cards) */}
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => {
          const rawUrl = project.videoUrl.trim();
          const isLocalVideo = rawUrl.startsWith("/videos/");
          const isExternal = rawUrl.startsWith("http");

          const cardInner = (
            <div
              className={`editorial-shadow group flex h-full flex-col overflow-hidden border-2 border-[#202124] ${project.cardBg} ${project.cardText} transition-transform duration-200 ${
                index % 3 === 1 ? "lg:translate-y-3" : ""
              }`}
            >
              {/* Thumbnail Frame */}
              <div className="relative aspect-video w-full overflow-hidden border-b-2 border-[#202124] bg-[#202124]">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#202124]/25 transition-opacity group-hover:bg-[#202124]/15" />

                <div className="absolute inset-0 flex flex-col justify-between p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="border-2 border-[#202124] bg-[#F2EEE7] px-2.5 py-0.5 font-label text-[10px] font-bold uppercase tracking-wider text-[#202124]">
                      {project.accentLabel}
                    </span>
                    <span className="border border-[#202124] bg-[#202124]/85 px-2 py-0.5 font-label text-[10px] font-medium uppercase tracking-wider text-[#F2EEE7]">
                      {project.durationOrTag}
                    </span>
                  </div>

                  {/* Play / View Indicator */}
                  <div className="flex items-center justify-center">
                    <div className="editorial-shadow-sm flex h-11 w-11 items-center justify-center border-2 border-[#202124] bg-[#F2EEE7] text-[#202124] transition-transform duration-200 group-hover:scale-110">
                      {isLocalVideo ? (
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4" />
                      )}
                    </div>
                  </div>

                  <div className="h-1" />
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="font-label text-[11px] font-bold uppercase tracking-wider opacity-80">
                    {project.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-extrabold leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed opacity-90">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t-2 border-[#202124]/20 pt-3 font-label text-xs font-bold uppercase tracking-wider">
                  <span>
                    {isLocalVideo
                      ? "WATCH REEL"
                      : isExternal
                        ? "VISIT PROJECT"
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
                  className="h-full w-full cursor-pointer text-left"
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
        <div className="flex flex-col justify-between gap-4 border-b-2 border-[#202124] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-[#202124]/70">
              Portfolio Vault
            </p>
            <h3 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-tight text-[#202124] sm:text-3xl">
              AI Video Reels &amp; Posters
            </h3>
          </div>

          <div className="inline-flex border-2 border-[#202124] bg-white p-1 editorial-shadow-sm">
            <button
              type="button"
              onClick={() => setActiveTab("reels")}
              className={`inline-flex items-center gap-2 px-4 py-2 font-label text-xs font-bold uppercase tracking-wider transition-colors ${
                activeTab === "reels"
                  ? "bg-[#202124] text-[#F2EEE7]"
                  : "text-[#202124] hover:bg-[#A8B8FF]/30"
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              AI Reels ({reels.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("visuals")}
              className={`inline-flex items-center gap-2 px-4 py-2 font-label text-xs font-bold uppercase tracking-wider transition-colors ${
                activeTab === "visuals"
                  ? "bg-[#202124] text-[#F2EEE7]"
                  : "text-[#202124] hover:bg-[#F47C5A]/30"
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
            {reels.map((reel, idx) => (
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
                className={`editorial-shadow-sm group overflow-hidden border-2 border-[#202124] text-left transition-transform duration-200 hover:-translate-y-1 ${
                  idx % 2 === 0 ? "bg-[#A8B8FF]" : "bg-[#F47C5A]"
                }`}
              >
                <div className="relative aspect-video w-full overflow-hidden border-b-2 border-[#202124] bg-[#202124]">
                  <img
                    src={reel.poster}
                    alt={reel.title}
                    className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 border-2 border-[#202124] bg-[#F2EEE7] px-2.5 py-0.5 font-label text-[10px] font-bold uppercase tracking-wider text-[#202124]">
                    {reel.tag}
                  </span>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="editorial-shadow-sm flex h-10 w-10 items-center justify-center border-2 border-[#202124] bg-[#F2EEE7] text-[#202124] transition-transform duration-200 group-hover:scale-110">
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </div>
                  </div>
                </div>
                <div className="p-4 text-[#202124]">
                  <p className="font-label text-[10px] font-bold uppercase tracking-wider opacity-80">
                    {reel.category}
                  </p>
                  <h4 className="mt-1 font-display text-base font-extrabold">
                    {reel.title}
                  </h4>
                </div>
              </button>
            ))}
          </div>
        ) : (
          /* Visuals / Posters Grid */
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visuals.map((item, idx) => (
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
                className={`editorial-shadow-sm group overflow-hidden border-2 border-[#202124] text-left transition-transform duration-200 hover:-translate-y-1 ${
                  idx % 2 === 0 ? "bg-[#F47C5A]" : "bg-[#A8B8FF]"
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b-2 border-[#202124] bg-[#202124]">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 text-[#202124]">
                  <p className="font-label text-[10px] font-bold uppercase tracking-wider opacity-80">
                    {item.category}
                  </p>
                  <h4 className="mt-1 font-display text-base font-extrabold">
                    {item.title}
                  </h4>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Compact, Easy-to-View Lightbox Modal */}
      {modalMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalMedia.title}
          onClick={() => setModalMedia(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#202124]/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="editorial-shadow w-full max-w-xl overflow-hidden border-2 border-[#202124] bg-[#F2EEE7] text-[#202124]"
          >
            <div className="flex items-center justify-between border-b-2 border-[#202124] bg-[#A8B8FF] px-4 py-3">
              <div className="pr-3">
                <p className="font-label text-[10px] font-bold uppercase tracking-wider text-[#202124]/80">
                  {modalMedia.category}
                </p>
                <h4 className="font-display text-base font-extrabold leading-tight sm:text-lg">
                  {modalMedia.title}
                </h4>
              </div>
              <button
                type="button"
                aria-label="Close viewer"
                onClick={() => setModalMedia(null)}
                className="editorial-shadow-sm flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#202124] bg-[#F2EEE7] text-[#202124] transition-colors hover:bg-[#F47C5A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center justify-center bg-[#202124] p-3">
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
