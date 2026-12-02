import React from "react";
import {
  ArrowUpRight,
  Award,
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
    bottomGradient: "from-[#F3F2FF] via-[#DFDAFF] to-[#B7A4FF]",
    bottomText: "text-[#090914]",
    borderGlow:
      "border-[#C4B5FD]/40 hover:border-[#C4B5FD] hover:shadow-[0_0_32px_rgba(124,92,255,0.25)]",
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
    bottomGradient: "from-[#FF5E00] to-[#C82800]",
    bottomText: "text-white",
    borderGlow:
      "border-[#FF5E00]/45 hover:border-[#FF5E00] hover:shadow-[0_0_32px_rgba(255,94,0,0.25)]",
    accentLabel: "CAMPAIGN",
    durationOrTag: "AI Film",
  },
  {
    id: "telugu-school-promo",
    title: "Telugu School Promo",
    category: "AI Video Promo · Multilingual",
    description:
      "~1 min, 8 clips with seamless English and Telugu dialogue and character continuity.",
    videoUrl: "/videos/school-ai-1.mp4",
    thumbnail: "/images/thumb-school-ai-1.jpg",
    bottomGradient: "from-[#B4FCEB] via-[#5EEAD4] to-[#2DD4BF]",
    bottomText: "text-[#090914]",
    borderGlow:
      "border-[#2DD4BF]/45 hover:border-[#2DD4BF] hover:shadow-[0_0_32px_rgba(45,212,191,0.25)]",
    accentLabel: "ENG + TEL",
    durationOrTag: "~1 min · 8 clips",
  },
  {
    id: "gemini-watermark-remover",
    title: "Gemini Watermark Remover",
    category: "AI Utility · Video & Image",
    description:
      "Tool that cleanly removes the Gemini watermark from both videos and images.",
    videoUrl: "https://huggingface.co/spaces/Dhaman09/GeminiWaterMarkRemover",
    bottomGradient: "from-[#171728] to-[#10101D]",
    bottomText: "text-[#F1F1FA]",
    borderGlow:
      "border-white/15 hover:border-[#7C5CFF]/70 hover:shadow-[0_0_32px_rgba(124,92,255,0.2)]",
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
    bottomGradient: "from-[#22142B] to-[#130E1C]",
    bottomText: "text-[#F1F1FA]",
    borderGlow:
      "border-[#F472B6]/30 hover:border-[#F472B6]/70 hover:shadow-[0_0_32px_rgba(244,114,182,0.2)]",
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
    bottomGradient: "from-[#11212D] to-[#0B141E]",
    bottomText: "text-[#F1F1FA]",
    borderGlow:
      "border-[#38BDF8]/30 hover:border-[#38BDF8]/70 hover:shadow-[0_0_32px_rgba(56,189,248,0.2)]",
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
    category: "AI Commercial · Multilingual",
    src: "/videos/school-ai-1.mp4",
    poster: "/images/thumb-school-ai-1.jpg",
    tag: "SCHOOL AI #1",
  },
  {
    id: "school-ai-2",
    title: "School AI Ad #2",
    category: "AI Commercial · Multilingual",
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
  "Multilingual Voice",
  "Posters & Brand Visuals",
];

const HERO_STATS = [
  { value: "5+", label: "Projects delivered" },
  { value: "3 Languages", label: "ENG · TEL · HIN" },
  { value: "48–72h", label: "Typical turnaround" },
  { value: "8s", label: "Clip-by-clip continuity" },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Brief",
    description:
      "Lock in brand goals, target audience, language (ENG/TEL/HIN), and visual mood.",
  },
  {
    step: "02",
    title: "Script",
    description:
      "Write tight, story-first scripts with scene-by-scene beats and dialogue pacing.",
  },
  {
    step: "03",
    title: "Prompt",
    description:
      "Direct AI frames in 8s clips with consistent characters, lighting, and framing.",
  },
  {
    step: "04",
    title: "Edit & Voice",
    description:
      "Assemble cuts, direct multilingual voiceovers, and polish color and rhythm.",
  },
  {
    step: "05",
    title: "Deliver",
    description:
      "Ship ready-to-publish ads, reels, and campaign visuals in 48–72 hours.",
  },
];

const EXPERIENCE_TIMELINE = [
  {
    role: "Co-Founder, AI Creative Producer",
    org: "Manify Media",
    period: "Present",
    highlight: "AI Video Production & Direction",
    points: [
      "Directing AI-generated commercials, promos, and reels in English, Telugu, and Hindi",
      "Building character-consistent storytelling workflows and client brand visuals",
    ],
    borderAccent: "border-[#7C5CFF]/35 hover:border-[#7C5CFF]",
    tiltClass: "lg:-rotate-1",
  },
  {
    role: "Designer & AI Learner",
    org: "Repeatless",
    period: "May 2025 – Present · Remote",
    highlight: "Startup by Instagram Creator",
    points: [
      "Handling brand and platform interface visuals for an AI automation startup",
      "Learning AI agent workflows and collaborating directly with creators on product",
    ],
    borderAccent: "border-[#2DD4BF]/35 hover:border-[#2DD4BF]",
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
    borderAccent: "border-[#F472B6]/35 hover:border-[#F472B6]",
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
    accentColor: "text-[#7C5CFF]",
    borderGlow: "border-[#7C5CFF]/30 hover:border-[#7C5CFF]/80",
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
    accentColor: "text-[#F472B6]",
    borderGlow: "border-[#F472B6]/30 hover:border-[#F472B6]/80",
    chips: ["Posters", "Reels", "Brand Visuals", "UI Visuals"],
  },
  {
    number: "03",
    title: "AI WEB & AGENTS",
    subtitle: "Rapid web launches and automated workflows.",
    tagline: "FAST BUILDS. SMART AUTOMATION.",
    icon: Bot,
    accentColor: "text-[#2DD4BF]",
    borderGlow: "border-[#2DD4BF]/30 hover:border-[#2DD4BF]/80",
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
    accentColor: "text-[#38BDF8]",
    borderGlow: "border-[#38BDF8]/30 hover:border-[#38BDF8]/80",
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
    cardClass:
      "border-white/15 bg-white/[0.03] hover:border-white/40 hover:bg-white/[0.06]",
    arrowColor: "text-white/70 group-hover:text-white",
  },
  {
    label: "WHATSAPP",
    value: "+91 8374313752",
    href: "https://wa.me/918374313752",
    cardClass:
      "border-[#2EE58B]/45 bg-[#2EE58B]/[0.05] hover:border-[#2EE58B] hover:bg-[#2EE58B]/[0.1]",
    arrowColor: "text-[#2EE58B]",
  },
  {
    label: "LINKEDIN",
    value: "dhaman-manikanth-goli",
    href: "https://www.linkedin.com/in/dhaman-manikanth-goli",
    cardClass:
      "border-[#38BDF8]/45 bg-[#38BDF8]/[0.05] hover:border-[#38BDF8] hover:bg-[#38BDF8]/[0.1]",
    arrowColor: "text-[#38BDF8]",
  },
  {
    label: "INSTAGRAM",
    value: "@dhaman_manikanth",
    href: "https://www.instagram.com/dhaman_manikanth/",
    cardClass:
      "border-[#F472B6]/45 bg-[#F472B6]/[0.05] hover:border-[#F472B6] hover:bg-[#F472B6]/[0.1]",
    arrowColor: "text-[#F472B6]",
  },
  {
    label: "YOUTUBE",
    value: "@Dhaman_explores",
    href: "https://www.youtube.com/@Dhaman_explores",
    cardClass:
      "border-[#7C5CFF]/50 bg-[#7C5CFF]/[0.06] hover:border-[#7C5CFF] hover:bg-[#7C5CFF]/[0.12]",
    arrowColor: "text-[#7C5CFF]",
  },
];

export default function PortfolioPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#06060C] text-[#F1F1FA]">
      {/* Subtle cursor-following glow */}
      <CursorGlow />

      {/* 1. Sticky Blurred Navbar */}
      <Navbar />

      <main className="relative z-10">
        {/* Top Marquee Strip */}
        <div className="marquee-wrapper overflow-hidden border-b border-white/10 bg-[#0D0D1A]/75 py-3 backdrop-blur-md">
          <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
            {[...MARQUEE_SKILLS, ...MARQUEE_SKILLS, ...MARQUEE_SKILLS].map(
              (skill, idx) => (
                <div
                  key={`${skill}-${idx}`}
                  className="flex items-center gap-8 text-[11px] font-medium uppercase tracking-[0.22em] text-[#9A9AB2]"
                >
                  <span>{skill}</span>
                  <span className="text-[#7C5CFF]">—</span>
                </div>
              )
            )}
          </div>
        </div>

        {/* 2. Hero Section */}
        <section className="relative overflow-hidden px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
          {/* Sweeping violet & cobalt corner glows matching reference */}
          <div
            aria-hidden="true"
            className="animate-blob-1 pointer-events-none absolute -left-32 -top-24 h-96 w-96 rounded-full bg-[#7C5CFF]/25 blur-[130px] sm:h-[480px] sm:w-[480px]"
          />
          <div
            aria-hidden="true"
            className="animate-blob-2 pointer-events-none absolute -right-32 top-8 h-96 w-96 rounded-full bg-[#3B82F6]/20 blur-[140px] sm:h-[500px] sm:w-[500px]"
          />

          <div className="relative mx-auto max-w-6xl">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0D0D1A]/90 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F1F1FA] backdrop-blur-md sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#7C5CFF]" />
              AI Video Creative Director · Designer
            </div>

            {/* Headline */}
            <h1 className="mt-7 max-w-4xl font-display text-5xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-7xl">
              I direct{" "}
              <span className="animate-gradient-text">AI into cinema.</span>
            </h1>

            {/* Subtext */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#9A9AB2] sm:text-lg">
              I&apos;m Dhaman, co-founder of Manify Media. I script, prompt and
              direct AI-generated ads, promos and reels in English, Telugu and
              Hindi, with characters and visuals that stay consistent from the
              first frame to the last.
            </p>

            {/* CTA Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#9D7BFF] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#06060C] shadow-[0_0_28px_rgba(124,92,255,0.45)] transition-all hover:scale-[1.03] hover:shadow-[0_0_36px_rgba(124,92,255,0.65)] sm:text-sm"
              >
                <Clapperboard className="h-4 w-4" />
                See my work
              </a>

              <a
                href="https://manify-media.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0D0D1A]/90 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:border-[#7C5CFF]/70 hover:bg-white/[0.06] sm:text-sm"
              >
                Manify Media
                <ArrowUpRight className="h-4 w-4 text-[#7C5CFF]" />
              </a>
            </div>

            {/* Stats Row */}
            <div className="mt-14 grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4 sm:gap-5">
              {HERO_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D1A]/80 p-4 pl-5 backdrop-blur-md sm:p-5 sm:pl-6"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-4 left-3 top-4 w-0.5 rounded-full ${
                      idx % 2 === 0 ? "bg-[#7C5CFF]" : "bg-[#2DD4BF]"
                    }`}
                  />
                  <div className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[11px] font-medium uppercase tracking-wider text-[#9A9AB2]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Selected Work + Video Reels & Visuals Vault */}
        <RevealSection
          id="work"
          className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24"
        >
          {/* Ambient corner glow matching Screenshot 2 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#7C5CFF]/15 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 top-24 h-96 w-96 rounded-full bg-[#3B82F6]/15 blur-[140px]"
          />

          <div className="relative mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <div className="flex items-center gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7C5CFF]">
                    Selected Work
                  </p>
                  <span className="h-px w-20 bg-white/15" />
                </div>
                <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.96] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  DIRECTED,
                  <br />
                  DESIGNED &amp;
                  <br />
                  <span className="text-[#7C5CFF]">SHIPPED.</span>
                </h2>
              </div>

              <p className="max-w-sm border-l-2 border-[#7C5CFF] pl-4 text-sm leading-relaxed text-[#9A9AB2]">
                AI commercials, multilingual promos, creative tools, and web
                builds. Click any live card to watch or explore.
              </p>
            </div>

            <WorkShowcase
              projects={PROJECTS}
              reels={VIDEO_REELS}
              visuals={BRAND_VISUALS}
            />
          </div>
        </RevealSection>

        {/* 5. Process (5 Numbered Steps) */}
        <RevealSection
          id="process"
          className="border-y border-white/10 bg-[#0A0A14]/60 px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2DD4BF]">
                Workflow
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
                How a brief becomes a film.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D0D1A]/90 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#7C5CFF]/60"
                >
                  <div>
                    <span className="font-display text-3xl font-extrabold text-[#7C5CFF]">
                      {item.step}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold uppercase text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9A9AB2]">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 h-0.5 w-8 bg-white/10 transition-all duration-300 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-[#7C5CFF] group-hover:to-[#2DD4BF]" />
                </div>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* 6. About & Experience Timeline */}
        <RevealSection id="about" className="px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Left Column */}
              <div className="lg:col-span-4">
                <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.94] tracking-tight text-white sm:text-6xl">
                  ABOUT
                  <br />
                  <span className="text-[#7C5CFF]">ME.</span>
                </h2>
                <div className="mt-5 h-1.5 w-20 rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#2DD4BF]" />
                <p className="mt-6 text-sm font-medium text-[#9A9AB2]">
                  B.Sc. Computer Science · BITS Pilani
                  <br />
                  Aug 2024 – Aug 2027 · Hyderabad, India
                </p>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-8">
                <p className="font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                  I&apos;m Dhaman — a Computer Science student at BITS Pilani
                  who loves storytelling with AI.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#9A9AB2]">
                  I direct AI-generated video ads and promos, design brand
                  visuals, and build websites and automation tools. Alongside
                  creative direction, I&apos;m a Zoho Developer experienced in
                  building applications, dashboards, and workflows across the
                  Zoho ecosystem.
                </p>

                {/* Experience Timeline Cards */}
                <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
                  {EXPERIENCE_TIMELINE.map((exp) => (
                    <div
                      key={exp.org}
                      className={`flex flex-col justify-between rounded-2xl border bg-[#0D0D1A]/90 p-5 backdrop-blur-md transition-all duration-300 hover:rotate-0 hover:-translate-y-1 ${exp.borderAccent} ${exp.tiltClass}`}
                    >
                      <div>
                        <span className="inline-block rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#9A9AB2]">
                          {exp.period}
                        </span>
                        <h3 className="mt-4 font-display text-lg font-bold leading-snug text-white">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-[#7C5CFF]">
                          {exp.highlight}
                        </p>

                        <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#9A9AB2]">
                          {exp.points.map((pt) => (
                            <li key={pt} className="flex gap-2">
                              <span className="text-[#7C5CFF]">→</span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 border-t border-white/10 pt-3 font-display text-xs font-extrabold uppercase tracking-wider text-white">
                        {exp.org}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* 7. Toolkit & Recognition */}
        <RevealSection
          id="toolkit"
          className="border-t border-white/10 bg-[#0A0A14]/60 px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7C5CFF]">
                Toolkit
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
                The stack behind the scenes.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {TOOLKIT_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.number}
                    className={`flex flex-col justify-between rounded-2xl border bg-[#0D0D1A]/90 p-6 backdrop-blur-md transition-all duration-300 sm:p-8 ${card.borderGlow}`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <Icon className={`h-6 w-6 ${card.accentColor}`} />
                        <Layers className="h-4 w-4 text-white/20" />
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl">
                        {card.number}. {card.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#9A9AB2]">
                        {card.subtitle}
                      </p>

                      {/* Chips */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {card.chips.map((chip) => (
                          <span
                            key={chip}
                            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-display text-xs font-semibold tracking-wide text-white"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 border-t border-white/10 pt-4 font-display text-xs font-bold uppercase tracking-widest text-[#9A9AB2]">
                      {card.tagline}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Recognition Banner */}
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#7C5CFF]/35 bg-gradient-to-r from-[#7C5CFF]/15 via-[#0D0D1A] to-[#2DD4BF]/15 p-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#7C5CFF]/20 text-[#7C5CFF]">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
                    Recognition
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold text-white">
                    Certificate of Merit — Naukri Young Turks 2026
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2DD4BF]/40 bg-[#06060C]/80 px-4 py-1.5 font-display text-sm font-bold text-[#2DD4BF]">
                <Sparkles className="h-4 w-4" />
                Score: 92.11
              </span>
            </div>
          </div>
        </RevealSection>

        {/* 8. Contact Section — Matching Reference Screenshot 1 */}
        <RevealSection
          id="contact"
          className="relative overflow-hidden border-t border-white/10 px-5 py-20 sm:px-8 sm:py-28"
        >
          {/* Sweeping corner glows matching Screenshot 1 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#7C5CFF]/25 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#3B82F6]/25 blur-[120px]"
          />

          <div className="relative mx-auto max-w-6xl">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              {/* Left Column — Huge Stacked Headline + Tilted Box */}
              <div className="lg:col-span-6">
                <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.94] tracking-tight text-white sm:text-6xl lg:text-7xl">
                  HAVE A
                  <br />
                  STORY?
                  <br />
                  LET&apos;S
                  <br />
                  <span className="text-[#7C5CFF]">FILM IT.</span>
                </h2>
                <div className="mt-6 h-1.5 w-14 rounded-full bg-[#7C5CFF]" />
                <div className="mt-8 inline-flex -rotate-2 items-center gap-3 border border-white/25 bg-[#0D0D1A]/75 px-5 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white backdrop-blur-md sm:text-base">
                  <MapPin className="h-5 w-5 shrink-0 text-[#7C5CFF]" />
                  <span>48–72H TURNAROUND · ENG / TEL / HIN</span>
                </div>
              </div>

              {/* Right Column — Stacked Colored-Border Glass Cards */}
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
                    className={`group flex items-center justify-between rounded-xl border px-6 py-4 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 ${item.cardClass}`}
                  >
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#9A9AB2]">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block font-display text-base font-bold text-white sm:text-lg">
                        {item.value}
                      </span>
                    </div>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${item.arrowColor}`}
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </RevealSection>
      </main>

      {/* 9. Footer */}
      <footer className="border-t border-white/10 bg-[#06060C] px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center text-xs text-[#9A9AB2] sm:flex-row sm:text-sm">
          <p>© 2026 Goli Dhaman Manikanth · Hyderabad, India</p>
          <p className="font-display font-bold text-white">
            DHAMAN<span className="text-[#7C5CFF]">.</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
