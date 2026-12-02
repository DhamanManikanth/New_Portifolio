import React from "react";
import {
  ArrowUpRight,
  Bot,
  Clapperboard,
  Code2,
  Film,
  Layers,
  MapPin,
  Palette,
  Sparkles,
} from "lucide-react";
import {
  CursorGlow,
  Navbar,
  ProjectItem,
  RevealSection,
  VideoReelItem,
  VisualItem,
  WorkShowcase,
} from "@/components/InteractiveEffects";

// ============================================================================
// PROJECTS DATA — Paste your video or live project URLs into `videoUrl` below.
// Leave `videoUrl: ""` to display "Link coming soon".
// ============================================================================
const PROJECTS: ProjectItem[] = [
  {
    id: "manify-media",
    title: "Manify Media: Sample Reels",
    category: "Agency · AI Commercials",
    description:
      "AI-generated commercials, brand reels, and creative media showcase for Manify Media.",
    videoUrl: "https://manify-media.vercel.app/",
    thumbnail: "/images/thumb-brand-reel.jpg",
    cardBg: "bg-[#A8B8FF]",
    cardText: "text-[#202124]",
    accentLabel: "LIVE AGENCY",
    durationOrTag: "Showcase",
  },
  {
    id: "adbranzia",
    title: 'AdBranzia: "Nearby, Not Nowhere"',
    category: "Ad Campaign · Storyline-Driven",
    description:
      "Storyline-driven AI commercial campaign crafted for hyper-local brand discovery.",
    videoUrl: "/videos/adbranzia-reel-1.mp4",
    thumbnail: "/images/thumb-adbranzia-1.jpg",
    cardBg: "bg-[#F47C5A]",
    cardText: "text-[#202124]",
    accentLabel: "CAMPAIGN",
    durationOrTag: "AI Film",
  },
  {
    id: "telugu-school-promo",
    title: "Telugu School Promo",
    category: "AI Video Promo · Bilingual",
    description:
      "~1 min promo with seamless English and Telugu dialogue and character continuity.",
    videoUrl: "/videos/school-ai-1.mp4",
    thumbnail: "/images/thumb-school-ai-1.jpg",
    cardBg: "bg-[#A8B8FF]",
    cardText: "text-[#202124]",
    accentLabel: "ENG + TEL",
    durationOrTag: "AI Promo",
  },
  {
    id: "gemini-watermark-remover",
    title: "Gemini Watermark Remover",
    category: "AI Utility · Video & Image",
    description:
      "Tool that cleanly removes the Gemini watermark from both videos and images.",
    videoUrl: "https://huggingface.co/spaces/Dhaman09/GeminiWaterMarkRemover",
    thumbnail: "/images/thumb-watermark-remover.png",
    cardBg: "bg-[#F47C5A]",
    cardText: "text-[#202124]",
    accentLabel: "HUGGING FACE",
    durationOrTag: "Live App",
  },
  {
    id: "boutique-creations",
    title: "Boutique-Creations",
    category: "Web Design · Business Website",
    description:
      "Responsive business website designed to present boutique collections and brand online.",
    videoUrl: "https://boutique-creations.vercel.app/",
    thumbnail: "/images/thumb-boutique.png",
    cardBg: "bg-[#A8B8FF]",
    cardText: "text-[#202124]",
    accentLabel: "BRAND WEB",
    durationOrTag: "Live Site",
  },
  {
    id: "edureach",
    title: "EduReach",
    category: "Web Design · Education Platform",
    description:
      "Clean, accessible education platform built to make learning resources easy to explore.",
    videoUrl: "https://edureach-website.vercel.app/",
    thumbnail: "/images/thumb-edureach.jpg",
    cardBg: "bg-[#F47C5A]",
    cardText: "text-[#202124]",
    accentLabel: "EDUCATION",
    durationOrTag: "Live Site",
  },
];

// ============================================================================
// PORTFOLIO VAULT: 9 SELECTED AI VIDEO REELS & 5 BRAND VISUALS
// ============================================================================
const VIDEO_REELS: VideoReelItem[] = [
  {
    id: "school-ai-1",
    title: "School AI Ad #1",
    category: "AI Commercial · Bilingual",
    src: "/videos/school-ai-1.mp4",
    poster: "/images/thumb-school-ai-1.jpg",
    tag: "SCHOOL AI #1",
  },
  {
    id: "school-ai-2",
    title: "School AI Ad #2",
    category: "AI Commercial · Bilingual",
    src: "/videos/school-ai-2.mp4",
    poster: "/images/thumb-school-ai-2.jpg",
    tag: "SCHOOL AI #2",
  },
  {
    id: "adbranzia-reel-1",
    title: "AdBranzia Reel #1",
    category: "Campaign · Storyline-Driven",
    src: "/videos/adbranzia-reel-1.mp4",
    poster: "/images/thumb-adbranzia-1.jpg",
    tag: "ADBRANZIA #1",
  },
  {
    id: "adbranzia-reel-2",
    title: "AdBranzia Reel #2",
    category: "Campaign · Storyline-Driven",
    src: "/videos/adbranzia-reel-2.mp4",
    poster: "/images/thumb-adbranzia-2.jpg",
    tag: "ADBRANZIA #2",
  },
  {
    id: "client-reel-1",
    title: "Client Reel #1",
    category: "Client Production · AI Video",
    src: "/videos/client-reel-1.mp4",
    poster: "/images/thumb-client-reel-1.jpg",
    tag: "CLIENT REEL 1",
  },
  {
    id: "client-reel-2",
    title: "Client Reel #2",
    category: "Client Production · AI Video",
    src: "/videos/client-reel-2.mp4",
    poster: "/images/thumb-client-reel-2.jpg",
    tag: "CLIENT REEL 2",
  },
  {
    id: "client-reel-3",
    title: "Client Reel #3",
    category: "Client Production · AI Video",
    src: "/videos/client-reel-3.mp4",
    poster: "/images/thumb-client-reel-3.jpg",
    tag: "CLIENT REEL 3",
  },
  {
    id: "brand-reel",
    title: "Brand Reel",
    category: "Brand Identity · AI Motion",
    src: "/videos/brand-reel.mp4",
    poster: "/images/thumb-brand-reel.jpg",
    tag: "BRAND REEL",
  },
  {
    id: "avatar-reel",
    title: "Avatar AI Reel",
    category: "AI Presenter · Character Continuity",
    src: "/videos/avatar-reel.mp4",
    poster: "/images/thumb-avatar-reel.jpg",
    tag: "AVATAR REEL",
  },
];

const BRAND_VISUALS: VisualItem[] = [
  {
    id: "poster-biryani",
    title: "Biryani Blockbuster Poster",
    category: "Poster Design · Campaign Visual",
    src: "/images/poster-biryani-blockbuster.jpg",
  },
  {
    id: "work-2",
    title: "Creative Direction Visual #2",
    category: "Brand Visual · AI Art",
    src: "/images/work-2.jpeg",
  },
  {
    id: "work-4",
    title: "Creative Direction Visual #4",
    category: "Brand Visual · Design",
    src: "/images/work-4.png",
  },
  {
    id: "work-5",
    title: "Creative Direction Visual #5",
    category: "Brand Visual · Design",
    src: "/images/work-5.png",
  },
  {
    id: "work-6",
    title: "Creative Direction Visual #6",
    category: "Brand Visual · AI Art",
    src: "/images/work-6.jpeg",
  },
];

// ============================================================================
// OTHER PORTFOLIO CONTENT
// ============================================================================
const MARQUEE_SKILLS = [
  "AI Video Ads",
  "Scriptwriting",
  "Prompt Direction",
  "Character Consistency",
  "Bilingual Voice (ENG · TEL)",
  "Posters & Brand Visuals",
];

const HERO_STATS = [
  { value: "5+", label: "Projects delivered", accent: "bg-[#A8B8FF]" },
  { value: "2 Languages", label: "English · Telugu", accent: "bg-[#F47C5A]" },
  { value: "AI + Zoho", label: "Creative & Systems", accent: "bg-[#B9D9A8]" },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Brief",
    description:
      "Lock in brand goals, target audience, language (English / Telugu), and visual mood.",
    accent: "bg-[#A8B8FF]",
  },
  {
    step: "02",
    title: "Script",
    description:
      "Write tight, story-first scripts with scene-by-scene beats and dialogue pacing.",
    accent: "bg-[#F47C5A]",
  },
  {
    step: "03",
    title: "Prompt",
    description:
      "Direct AI frames with consistent characters, lighting, and cinematic framing.",
    accent: "bg-[#B9D9A8]",
  },
  {
    step: "04",
    title: "Edit & Voice",
    description:
      "Assemble cuts, direct English and Telugu voiceovers, and polish color and rhythm.",
    accent: "bg-[#F2EEE7]",
  },
  {
    step: "05",
    title: "Deliver",
    description:
      "Ship ready-to-publish ads, reels, and campaign visuals tailored to your platforms.",
    accent: "bg-[#A8B8FF]",
  },
];

const EXPERIENCE_TIMELINE = [
  {
    role: "Co-Founder, AI Creative Producer",
    org: "Manify Media",
    period: "Present",
    highlight: "AI Video Production & Direction",
    points: [
      "Directing AI-generated commercials, promos, and reels in English and Telugu",
      "Building character-consistent storytelling workflows and client brand visuals",
    ],
    cardBg: "bg-[#A8B8FF]",
    tiltClass: "lg:-rotate-1",
  },
  {
    role: "Designer & AI Learner",
    org: "Repeatless",
    period: "Experience · Remote",
    highlight: "Startup by Instagram Creator",
    points: [
      "Handling brand and platform interface visuals for an AI automation startup",
      "Learning AI agent workflows and collaborating directly with creators on product",
    ],
    cardBg: "bg-[#F47C5A]",
    tiltClass: "lg:rotate-1",
  },
  {
    role: "Zoho Developer",
    org: "Eva Software Solutions",
    period: "7 months",
    highlight: "Enterprise Systems & Automation",
    points: [
      "Configured solutions across Zoho Creator, CRM, Analytics, Books, and Bookings",
      "Built workflow automations, reports, dashboards, and technical documentation",
    ],
    cardBg: "bg-[#B9D9A8]",
    tiltClass: "lg:-rotate-1",
  },
];

const TOOLKIT_CARDS = [
  {
    number: "01",
    title: "AI VIDEO",
    subtitle: "From blank page to frame-locked cinema.",
    tagline: "STORY-FIRST. CHARACTER-LOCKED.",
    icon: Film,
    cardBg: "bg-[#F2EEE7]",
    chipBg: "bg-[#A8B8FF]",
    chips: [
      "Google Flow",
      "Prompt Writing",
      "Storyboarding",
      "Voiceover Direction",
      "Character Continuity",
    ],
  },
  {
    number: "02",
    title: "DESIGN",
    subtitle: "Visuals that stop the scroll and stay memorable.",
    tagline: "CLEAN. CINEMATIC. NO NOISE.",
    icon: Palette,
    cardBg: "bg-[#F2EEE7]",
    chipBg: "bg-[#F47C5A]",
    chips: ["Posters", "Reels", "Brand Visuals", "UI Visuals"],
  },
  {
    number: "03",
    title: "AI WEB & AGENTS",
    subtitle: "Rapid web launches and automated workflows.",
    tagline: "FAST BUILDS. SMART AUTOMATION.",
    icon: Bot,
    cardBg: "bg-[#F2EEE7]",
    chipBg: "bg-[#A8B8FF]",
    chips: [
      "Lovable.dev",
      "Framer AI",
      "Base44",
      "Wix",
      "n8n",
      "OpenAI Assistants",
    ],
  },
  {
    number: "04",
    title: "DEV & ZOHO",
    subtitle: "Structured code and business-grade systems.",
    tagline: "BUILT TO RUN IN THE REAL WORLD.",
    icon: Code2,
    cardBg: "bg-[#F2EEE7]",
    chipBg: "bg-[#F47C5A]",
    chips: [
      "HTML/CSS/JS",
      "Python",
      "SQL",
      "Zoho Creator",
      "CRM",
      "Analytics",
    ],
  },
];

const CONTACT_LINKS = [
  {
    label: "EMAIL",
    value: "dhaman211@gmail.com",
    href: "mailto:dhaman211@gmail.com",
    cardBg: "bg-[#F2EEE7] text-[#202124]",
  },
  {
    label: "LINKEDIN",
    value: "dhaman-manikanth-goli",
    href: "https://www.linkedin.com/in/dhaman-manikanth-goli",
    cardBg: "bg-[#A8B8FF] text-[#202124]",
  },
  {
    label: "INSTAGRAM",
    value: "@dhaman_manikanth",
    href: "https://www.instagram.com/dhaman_manikanth/",
    cardBg: "bg-[#F47C5A] text-[#202124]",
  },
  {
    label: "YOUTUBE",
    value: "@Dhaman_explores",
    href: "https://www.youtube.com/@Dhaman_explores",
    cardBg: "bg-[#B9D9A8] text-[#202124]",
  },
];

export default function PortfolioPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#F2EEE7] text-[#202124]">
      {/* Subtle cursor-following tint */}
      <CursorGlow />

      {/* 1. Sticky Warm Ivory Navbar */}
      <Navbar />

      <main className="relative z-10">
        {/* 2. Hero Section — Warm Ivory (#F2EEE7) */}
        <section className="relative overflow-hidden border-b-2 border-[#202124] bg-[#F2EEE7] px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
          {/* Soft floating Periwinkle & Coral blobs */}
          <div
            aria-hidden="true"
            className="animate-blob-1 pointer-events-none absolute -right-24 -top-16 h-72 w-72 rounded-full bg-[#A8B8FF]/55 blur-[90px] sm:h-96 sm:w-96"
          />
          <div
            aria-hidden="true"
            className="animate-blob-2 pointer-events-none absolute -left-24 bottom-4 h-72 w-72 rounded-full bg-[#F47C5A]/35 blur-[95px] sm:h-80 sm:w-80"
          />

          <div className="relative mx-auto max-w-6xl">
            <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                {/* Tag */}
                <div className="editorial-shadow-sm inline-flex items-center gap-2 border-2 border-[#202124] bg-[#B9D9A8] px-4 py-1.5 font-label text-xs font-bold uppercase tracking-[0.14em] text-[#202124]">
                  <span className="h-2 w-2 rounded-full bg-[#202124]" />
                  AI Video Creative Director · Designer
                </div>

                {/* Headline */}
                <h1 className="mt-7 font-display text-5xl font-extrabold leading-[0.98] tracking-tight text-[#202124] sm:text-6xl lg:text-7xl">
                  I direct{" "}
                  <span className="animate-gradient-text">
                    AI into cinema.
                  </span>
                </h1>

                {/* Subtext */}
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#202124]/80 sm:text-lg">
                  I&apos;m Dhaman, co-founder of Manify Media. I script, prompt
                  and direct AI-generated ads, promos and reels in English and
                  Telugu, with characters and visuals that stay consistent from
                  the first frame to the last.
                </p>

                {/* CTA Buttons */}
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href="#work"
                    className="editorial-shadow inline-flex items-center gap-2 border-2 border-[#202124] bg-[#202124] px-6 py-3 font-label text-xs font-bold uppercase tracking-wider text-[#F2EEE7] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 sm:text-sm"
                  >
                    <Clapperboard className="h-4 w-4 text-[#F47C5A]" />
                    See my work
                  </a>

                  <a
                    href="https://manify-media.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-shadow inline-flex items-center gap-2 border-2 border-[#202124] bg-[#A8B8FF] px-6 py-3 font-label text-xs font-bold uppercase tracking-wider text-[#202124] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 sm:text-sm"
                  >
                    Manify Media
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Asymmetric Stats Column */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
                {HERO_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className={`editorial-shadow-sm border-2 border-[#202124] p-4 ${stat.accent}`}
                  >
                    <div className="font-display text-2xl font-extrabold tracking-tight text-[#202124] sm:text-3xl">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 font-label text-xs font-bold uppercase tracking-wider text-[#202124]/80">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Marquee Strip — Graphite (#202124) */}
        <div className="marquee-wrapper overflow-hidden border-b-2 border-[#202124] bg-[#202124] py-3.5 text-[#F2EEE7]">
          <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
            {[...MARQUEE_SKILLS, ...MARQUEE_SKILLS, ...MARQUEE_SKILLS].map(
              (skill, idx) => (
                <div
                  key={`${skill}-${idx}`}
                  className="flex items-center gap-8 font-label text-xs font-bold uppercase tracking-[0.2em] sm:text-sm"
                >
                  <span>{skill}</span>
                  <span className="text-[#F47C5A]">✦</span>
                </div>
              )
            )}
          </div>
        </div>

        {/* 4. Selected Work — Periwinkle & Coral Cards on Warm Ivory */}
        <RevealSection
          id="work"
          className="border-b-2 border-[#202124] bg-[#F2EEE7] px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-[#F47C5A]">
                  Selected Work
                </p>
                <h2 className="mt-2 font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight text-[#202124] sm:text-5xl">
                  Directed, designed &amp; shipped.
                </h2>
              </div>

              <p className="max-w-sm border-l-2 border-[#202124] pl-4 text-sm font-medium leading-relaxed text-[#202124]/75">
                AI commercials, bilingual promos, creative tools, and web
                builds. Click any card to watch or explore.
              </p>
            </div>

            <WorkShowcase
              projects={PROJECTS}
              reels={VIDEO_REELS}
              visuals={BRAND_VISUALS}
            />
          </div>
        </RevealSection>

        {/* 5. Process (5 Numbered Steps) — Graphite (#202124) */}
        <RevealSection
          id="process"
          className="border-b-2 border-[#202124] bg-[#202124] px-5 py-20 text-[#F2EEE7] sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-[#B9D9A8]">
                Workflow
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F2EEE7] sm:text-5xl">
                How a brief becomes a film.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {PROCESS_STEPS.map((item, idx) => (
                <div
                  key={item.step}
                  className={`editorial-shadow-ivory flex flex-col justify-between border-2 border-[#F2EEE7] p-5 text-[#202124] transition-transform duration-200 hover:-translate-y-1 ${
                    item.accent
                  } ${idx % 2 === 1 ? "lg:translate-y-3" : ""}`}
                >
                  <div>
                    <span className="font-label text-2xl font-bold">
                      {item.step}.
                    </span>
                    <h3 className="mt-3 font-display text-xl font-extrabold uppercase">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-[#202124]/85">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* 6. About & Experience Timeline — Warm Ivory (#F2EEE7) */}
        <RevealSection
          id="about"
          className="border-b-2 border-[#202124] bg-[#F2EEE7] px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Left Column */}
              <div className="lg:col-span-4">
                <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.94] tracking-tight text-[#202124] sm:text-6xl">
                  ABOUT
                  <br />
                  ME<span className="text-[#F47C5A]">.</span>
                </h2>
                <div className="mt-5 h-2 w-24 border border-[#202124] bg-[#A8B8FF]" />
                <p className="mt-6 font-label text-xs font-bold uppercase tracking-wider text-[#202124]/75">
                  B.Sc. Computer Science · BITS Pilani
                  <br />
                  Aug 2024 – Aug 2027 · Hyderabad, India
                </p>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-8">
                <p className="font-display text-2xl font-extrabold leading-snug text-[#202124] sm:text-3xl">
                  I&apos;m Dhaman — a Computer Science student at BITS Pilani
                  who loves storytelling with AI.
                </p>
                <p className="mt-4 text-base font-medium leading-relaxed text-[#202124]/80">
                  I direct AI-generated video ads and promos, design brand
                  visuals, and build websites and automation tools. Alongside
                  creative direction, I&apos;m a Zoho Developer experienced in
                  building applications, dashboards, and workflows across the
                  Zoho ecosystem.
                </p>
                <p className="mt-4 text-base font-medium leading-relaxed text-[#202124]/80">
                  Beyond client work, I&apos;ve served as Hackathon Coordinator
                  and Editor for the NIAT GenAI Club and contributed to campus
                  campaigns with the Media Council Club — mentoring peers on
                  AI tools and applying technology to storytelling, education,
                  and cross-cultural creative projects.
                </p>

                {/* Experience Timeline Cards */}
                <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
                  {EXPERIENCE_TIMELINE.map((exp) => (
                    <div
                      key={exp.org}
                      className={`editorial-shadow flex flex-col justify-between border-2 border-[#202124] p-5 text-[#202124] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 ${exp.cardBg} ${exp.tiltClass}`}
                    >
                      <div>
                        <span className="inline-block border-2 border-[#202124] bg-[#F2EEE7] px-2.5 py-0.5 font-label text-[10px] font-bold uppercase tracking-wider text-[#202124]">
                          {exp.period}
                        </span>
                        <h3 className="mt-4 font-display text-lg font-extrabold leading-snug">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-xs font-bold opacity-80">
                          {exp.highlight}
                        </p>

                        <ul className="mt-4 space-y-2 text-xs font-medium leading-relaxed">
                          {exp.points.map((pt) => (
                            <li key={pt} className="flex gap-2">
                              <span className="font-bold">→</span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 border-t-2 border-[#202124]/25 pt-3 font-label text-xs font-bold uppercase tracking-wider">
                        {exp.org}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* 7. Toolkit & Recognition — Sage Green (#B9D9A8) */}
        <RevealSection
          id="toolkit"
          className="border-b-2 border-[#202124] bg-[#B9D9A8] px-5 py-20 text-[#202124] sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-[#202124]/75">
                  Skills &amp; Toolkit
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#202124] sm:text-5xl">
                  The stack behind the scenes.
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {TOOLKIT_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.number}
                    className={`editorial-shadow flex flex-col justify-between border-2 border-[#202124] p-6 sm:p-8 ${card.cardBg}`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <Icon className="h-6 w-6 text-[#202124]" />
                        <Layers className="h-4 w-4 text-[#202124]/40" />
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
                        {card.number}. {card.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium text-[#202124]/75">
                        {card.subtitle}
                      </p>

                      {/* Chips */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {card.chips.map((chip) => (
                          <span
                            key={chip}
                            className={`border-2 border-[#202124] px-3 py-1 font-label text-xs font-bold uppercase tracking-wide text-[#202124] ${card.chipBg}`}
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 border-t-2 border-[#202124]/20 pt-4 font-label text-xs font-bold uppercase tracking-widest text-[#202124]/75">
                      {card.tagline}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Recognition & Certifications */}
            <div className="mt-12">
              <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-[#202124]/75">
                    Certifications &amp; Recognition
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-tight text-[#202124] sm:text-3xl">
                    Verified credentials &amp; awards.
                  </h3>
                </div>
              </div>

              {/* Featured Anthropic Credential */}
              <div className="editorial-shadow border-2 border-[#202124] bg-[#F2EEE7] p-6 sm:p-8">
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div className="h-24 w-24 shrink-0 overflow-hidden border-2 border-[#202124] bg-white p-1.5 editorial-shadow-sm">
                      <img
                        src="/images/badge-claude-dev.png"
                        alt="Claude Certified Developer - Foundations Badge"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="border-2 border-[#202124] bg-[#F47C5A] px-2.5 py-0.5 font-label text-[10px] font-bold uppercase tracking-wider text-[#202124]">
                          Certification
                        </span>
                        <span className="border-2 border-[#202124] bg-[#A8B8FF] px-2.5 py-0.5 font-label text-[10px] font-bold uppercase tracking-wider text-[#202124]">
                          Foundational
                        </span>
                      </div>
                      <h4 className="mt-2 font-display text-xl font-extrabold text-[#202124] sm:text-2xl">
                        Claude Certified Developer - Foundations
                      </h4>
                      <p className="mt-1 font-label text-xs font-bold uppercase tracking-wider text-[#202124]/75">
                        Issued by{" "}
                        <a
                          href="https://www.credly.com/org/anthropic"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-2 underline-offset-2 hover:text-[#F47C5A]"
                        >
                          Anthropic
                        </a>
                      </p>
                      <p className="mt-2.5 max-w-2xl text-sm font-medium leading-relaxed text-[#202124]/80">
                        The Claude Certified Developer – Foundations credential
                        is designed for developers. Earners can build,
                        integrate, and ship production applications and agents
                        on Claude using the Claude API, Claude Code, custom
                        tools, and MCP servers.
                      </p>
                    </div>
                  </div>

                  <a
                    href="https://www.credly.com/badges/ea98e2cf-80b8-4593-a572-528ec2075992/public_url"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-shadow-sm inline-flex shrink-0 items-center gap-2 self-start border-2 border-[#202124] bg-[#202124] px-4 py-2.5 font-label text-xs font-bold uppercase tracking-wider text-[#F2EEE7] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 md:self-center"
                  >
                    Verify Credential
                    <ArrowUpRight className="h-4 w-4 text-[#F47C5A]" />
                  </a>
                </div>
              </div>

              {/* Additional Certificates Grid */}
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {/* Claude Credly Credential Screenshot */}
                <a
                  href="https://www.credly.com/badges/ea98e2cf-80b8-4593-a572-528ec2075992/public_url"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-shadow group flex flex-col justify-between overflow-hidden border-2 border-[#202124] bg-[#F2EEE7] transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b-2 border-[#202124] bg-white">
                    <img
                      src="/images/cert-claude-credly.png"
                      alt="Claude Certified Developer - Foundations Credential"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 p-4">
                    <div>
                      <span className="font-label text-[10px] font-bold uppercase tracking-wider text-[#F47C5A]">
                        Anthropic · Credly
                      </span>
                      <h4 className="mt-1 font-display text-base font-extrabold text-[#202124]">
                        Claude Certified Developer
                      </h4>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#202124]" />
                  </div>
                </a>

                {/* Naukri Young Turks 2026 */}
                <a
                  href="https://www.naukri.com/campus/certificates/young_turks26_round_1_achievement/v0/6acf49004e85f92659e62aad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-shadow group flex flex-col justify-between overflow-hidden border-2 border-[#202124] bg-[#F2EEE7] transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b-2 border-[#202124] bg-white">
                    <img
                      src="/images/cert-young-turks.jpg"
                      alt="Certificate of Merit - Naukri Campus Young Turks 2026"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 p-4">
                    <div>
                      <span className="font-label text-[10px] font-bold uppercase tracking-wider text-[#202124]/70">
                        Naukri Young Turks 2026
                      </span>
                      <h4 className="mt-0.5 font-display text-base font-extrabold text-[#202124]">
                        Certificate of Merit
                      </h4>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex shrink-0 items-center gap-1 border-2 border-[#202124] bg-[#A8B8FF] px-2.5 py-1 font-label text-xs font-bold text-[#202124]">
                        <Sparkles className="h-3.5 w-3.5" />
                        92.11
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#202124]" />
                    </div>
                  </div>
                </a>

                {/* NIAT GenAI Club Certificate */}
                <a
                  href="https://drive.google.com/file/d/1tV223b80yVN8W7abUEP_VpZzMkUkk7oN/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-shadow group flex flex-col justify-between overflow-hidden border-2 border-[#202124] bg-[#F2EEE7] transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b-2 border-[#202124] bg-white">
                    <img
                      src="/images/cert-genai-club.jpg"
                      alt="Certificate of Appreciation - NIAT GenAI Club"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 p-4">
                    <div>
                      <span className="font-label text-[10px] font-bold uppercase tracking-wider text-[#202124]/70">
                        NIAT GenAI Club · 2024–2026
                      </span>
                      <h4 className="mt-0.5 font-display text-base font-extrabold text-[#202124]">
                        Editor — Creative &amp; Content
                      </h4>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#202124]" />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* 8. Contact Section — Periwinkle & Coral Editorial Split */}
        <RevealSection
          id="contact"
          className="bg-[#A8B8FF] px-5 py-20 text-[#202124] sm:px-8 sm:py-28"
        >
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              {/* Left Column */}
              <div className="lg:col-span-6">
                <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.94] tracking-tight text-[#202124] sm:text-6xl lg:text-7xl">
                  HAVE A
                  <br />
                  STORY?
                  <br />
                  LET&apos;S
                  <br />
                  FILM IT.
                </h2>
                <div className="mt-6 h-2 w-16 bg-[#202124]" />
                <div className="editorial-shadow-sm mt-8 inline-flex -rotate-2 items-center gap-3 border-2 border-[#202124] bg-[#F2EEE7] px-5 py-3 font-label text-sm font-bold uppercase tracking-wider text-[#202124]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#F47C5A]" />
                  <span>OPEN FOR PROJECTS · ENGLISH &amp; TELUGU</span>
                </div>
              </div>

              {/* Right Column — Stacked Rectangular Contact Cards */}
              <div className="flex flex-col gap-3.5 lg:col-span-6">
                {CONTACT_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={
                      item.href.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel={
                      item.href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className={`editorial-shadow group flex items-center justify-between border-2 border-[#202124] px-6 py-4 transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 ${item.cardBg}`}
                  >
                    <div>
                      <span className="block font-label text-[10px] font-bold uppercase tracking-[0.2em] opacity-70">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block font-display text-base font-extrabold sm:text-lg">
                        {item.value}
                      </span>
                    </div>
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </RevealSection>
      </main>

      {/* 9. Footer — Graphite (#202124) */}
      <footer className="border-t-2 border-[#202124] bg-[#202124] px-5 py-8 text-[#F2EEE7] sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center text-xs sm:flex-row sm:text-sm">
          <p className="font-medium text-[#F2EEE7]/80">
            © 2026 Goli Dhaman Manikanth · Hyderabad, India
          </p>
          <p className="font-display font-extrabold text-[#F2EEE7]">
            DHAMAN<span className="text-[#F47C5A]">.</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
