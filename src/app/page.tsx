import React from "react";
import { ArrowUpRight } from "lucide-react";
import {
  CursorGlow,
  Navbar,
  ProjectItem,
  RecognitionItem,
  RecognitionList,
  RevealSection,
  ToolkitItem,
  ToolkitSwitcher,
  VideoReelItem,
  VisualItem,
  WorkShowcase,
} from "@/components/InteractiveEffects";

// ============================================================================
// PROJECTS DATA — Paste your video or live project URLs into `videoUrl` below.
// ============================================================================
const PROJECTS: ProjectItem[] = [
  {
    id: "gemini-watermark-remover",
    title: "Gemini Watermark Remover",
    category: "AI Tooling",
    description:
      "Local & cloud AI-watermark detector and remover for both videos and images.",
    videoUrl: "https://huggingface.co/spaces/Dhaman09/GeminiWaterMarkRemover",
    thumbnail: "/images/thumb-watermark-remover.png",
    marqueeLabel: "GEMINI WATERMARK REMOVER",
  },
  {
    id: "boutique-creations",
    title: "Boutique-Creations",
    category: "Web Development",
    description:
      "Responsive business website built to showcase boutique collections and appointments online.",
    videoUrl: "https://boutique-creations.vercel.app/",
    thumbnail: "/images/thumb-boutique.png",
    marqueeLabel: "BOUTIQUE CREATIONS",
  },
  {
    id: "edureach",
    title: "EduReach",
    category: "Education Web App",
    description:
      "Accessible education platform built to help students explore programs and placements.",
    videoUrl: "https://edureach-website.vercel.app/",
    thumbnail: "/images/thumb-edureach.jpg",
    marqueeLabel: "EDUREACH PLATFORM",
  },
  {
    id: "manify-media",
    title: "Manify Media",
    category: "Agency & Production",
    description:
      "AI-powered creative production initiative crafting brand videos, ads, and digital experiences.",
    videoUrl: "https://manify-media.vercel.app/",
    thumbnail: "/images/thumb-manify-media.jpg",
    marqueeLabel: "MANIFY MEDIA",
  },
  {
    id: "adbranzia",
    title: 'AdBranzia: "Nearby, Not Nowhere"',
    category: "AI Commercial",
    description:
      "Storyline-driven AI commercial campaign crafted for hyper-local brand discovery.",
    videoUrl: "/videos/adbranzia-reel-1.mp4",
    thumbnail: "/images/thumb-adbranzia-1.jpg",
    marqueeLabel: "ADBRANZIA CAMPAIGN",
  },
  {
    id: "telugu-school-promo",
    title: "Telugu School Promo",
    category: "Bilingual AI Promo",
    description:
      "Bilingual English and Telugu promotional film with character and visual continuity.",
    videoUrl: "/videos/school-ai-1.mp4",
    thumbnail: "/images/thumb-school-ai-1.jpg",
    marqueeLabel: "TELUGU SCHOOL PROMO",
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
// DEVELOPER-FIRST TOOLKIT, EXPERIENCE, PROCESS & RECOGNITION DATA
// ============================================================================
const TOOLKIT_ITEMS: ToolkitItem[] = [
  {
    id: "zoho-automation",
    title: "BUSINESS APPS & AUTOMATION",
    highlightTitle: "Zoho Ecosystem & Workflow Automation",
    summary:
      "Developing and customizing business applications in Zoho Creator with Deluge scripting, custom functions, workflow rules, API integration, and cross-app connections—alongside n8n and Make to eliminate repetitive manual processes.",
    phase1: "Zoho Suite: Creator, CRM, Books, Analytics",
    phase2: "Automation: Deluge, APIs, n8n, Make",
    chips: [
      "Zoho Creator",
      "Deluge Scripting",
      "Zoho CRM",
      "Zoho Books",
      "Zoho Analytics",
      "Zoho Bookings",
      "Zoho Inventory",
      "Zoho Writer & Mail",
      "API Integration",
      "n8n",
      "Make",
    ],
  },
  {
    id: "programming-data",
    title: "PROGRAMMING & DATA",
    highlightTitle: "Python, C++ & Data Foundations",
    summary:
      "Programming foundation in Python and C++, exploring NumPy, Pandas, Scikit-learn, SQL, data structures and algorithms (DSA), and machine learning concepts to build intelligent AI-driven applications.",
    phase1: "Languages: Python, C++, SQL, JS",
    phase2: "Data & ML: NumPy, Pandas, Scikit-learn",
    chips: [
      "Python",
      "C++",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "SQL",
      "Data Structures & Algorithms",
      "HTML / CSS / JS",
    ],
  },
  {
    id: "ai-genai",
    title: "AI & GENERATIVE AI",
    highlightTitle: "Practical AI Systems & GenAI Workflows",
    summary:
      "Exploring how generative AI moves beyond experimentation into practical business workflows and products—combining Claude API, MCP servers, Google Gemini, Google Flow, Veo, Nano Banana Pro, Kling, and Runway.",
    phase1: "LLMs & Agents: Claude API, MCP, Gemini",
    phase2: "GenAI Video: Veo, Flow, Kling, Runway",
    chips: [
      "Claude API & MCP",
      "Google Gemini",
      "Google Flow",
      "Veo",
      "Nano Banana Pro",
      "Kling",
      "Runway",
      "Prompt Engineering",
    ],
  },
  {
    id: "ai-dev-tools",
    title: "AI-ASSISTED DEV",
    highlightTitle: "Rapid Prototyping & Software Tooling",
    summary:
      "Using modern AI-assisted development platforms to accelerate requirements analysis, code generation, UI building, and functional product prototyping.",
    phase1: "IDEs & Agents: Cursor, Antigravity",
    phase2: "Prototyping: Replit, Lovable.dev, Base44",
    chips: [
      "Cursor",
      "Google Antigravity",
      "Replit",
      "Lovable.dev",
      "Base44",
      "Framer AI",
      "OpenAI Assistants",
    ],
  },
  {
    id: "creative-media",
    title: "CREATIVE PRODUCTION",
    highlightTitle: "Digital Media, Video & Brand Visuals",
    summary:
      "Combining creative direction with technology at Manify Media—producing AI-powered advertisements, product visuals, posters, and bilingual (English & Telugu) video content.",
    phase1: "Editing & Design: Premiere Pro, Canva, CapCut",
    phase2: "Production: Ads, Brand Visuals, ENG & TEL",
    chips: [
      "Adobe Premiere Pro",
      "Canva",
      "CapCut",
      "AI Video Ads",
      "Visual Storytelling",
      "Posters & Brand Visuals",
      "English & Telugu",
    ],
  },
];

const PROFESSIONAL_INTERESTS = [
  "AI Systems Development",
  "Generative AI",
  "AI Agents",
  "Business Process Automation",
  "Intelligent Workflows",
  "Software Development",
  "Machine Learning",
  "Creative AI Production",
  "Tech Entrepreneurship",
];

const PROCESS_BANNERS = [
  {
    step: "01",
    title: "DISCOVER",
    description:
      "Understand real-world business requirements, operational bottlenecks, and creative goals before writing code or prompts.",
    gradient: "from-[#0E162E] via-[#131129] to-[#260D14]",
  },
  {
    step: "02",
    title: "ARCHITECT",
    description:
      "Map out data models, Deluge workflows, API integrations, or scene-by-scene scripts for clear, scalable execution.",
    gradient: "from-[#1A1228] via-[#111118] to-[#0E1F26]",
  },
  {
    step: "03",
    title: "BUILD",
    description:
      "Develop Zoho Creator apps, web interfaces, AI utilities, and creative assets with hands-on iteration.",
    gradient: "from-[#241010] via-[#121216] to-[#111D2B]",
  },
  {
    step: "04",
    title: "SHIP",
    description:
      "Test edge cases, refine UX, and deliver practical solutions that reduce manual work and drive measurable impact.",
    gradient: "from-[#161026] via-[#0E0E12] to-[#290F0F]",
  },
];

const EXPERIENCE_ROWS = [
  {
    period: "DEC 2025 – AUG 2026",
    role: "ZOHO DEVELOPER INTERN",
    org: "EVA SOFTWARE SOLUTIONS",
    description:
      "Developed and customized business applications using Zoho Creator, Deluge scripting, workflow automation, custom functions, and API connections across Zoho CRM, Books, Analytics, Bookings, Inventory, Writer, and Mail. Built an appointment management app that reduced manual Google Sheets dependency by ~60%.",
  },
  {
    period: "2026 – PRESENT",
    role: "CO-FOUNDER",
    org: "MANIFY MEDIA",
    description:
      "Leading an AI-powered creative production initiative at the intersection of AI, creativity, and business. Handling client requirements, creative strategy, AI production workflows, advertisements, brand videos, and digital solutions in English and Telugu.",
  },
  {
    period: "EXPERIENCE · REMOTE",
    role: "DESIGNER & AI LEARNER",
    org: "REPEATLESS",
    description:
      "Collaborated with a creator-led startup building AI automation workflows—handling brand visuals, platform interface design, and early-stage product workflows.",
  },
  {
    period: "CAMPUS LEADERSHIP",
    role: "EDITOR",
    org: "GENERATIVE AI CLUB, NIAT",
    description:
      "Supported AI initiatives and the first NIAT club hackathon, helping students experiment with platforms like Lovable.dev and Base44 to build websites and prototypes.",
  },
  {
    period: "CAMPUS TEAM",
    role: "MARKETING TEAM",
    org: "MEDIA COUNCIL CLUB, NIAT",
    description:
      "Contributed to creative communication, promotional campaigns, content presentation, and student engagement initiatives across campus.",
  },
];

const RECOGNITIONS: RecognitionItem[] = [
  {
    id: "claude-dev",
    year: "2026",
    title: "Claude Certified Developer - Foundations",
    subtitle:
      "Issued by Anthropic · Build, integrate, and ship production applications and agents using Claude API, Claude Code, custom tools, and MCP servers.",
    issuer: "ANTHROPIC · CREDLY",
    href: "https://www.credly.com/badges/ea98e2cf-80b8-4593-a572-528ec2075992/public_url",
    image: "/images/cert-claude-credly.png",
    badgeText: "CERTIFICATION",
  },
  {
    id: "young-turks",
    year: "2026",
    title: "Certificate of Merit — Naukri Young Turks",
    subtitle:
      "Recognized among top performers in India's largest skill contest with a 92.11 percentile score.",
    issuer: "NAUKRI CAMPUS",
    href: "https://www.naukri.com/campus/certificates/young_turks26_round_1_achievement/v0/6acf49004e85f92659e62aad",
    image: "/images/cert-young-turks.jpg",
    badgeText: "92.11%",
  },
  {
    id: "genai-editor",
    year: "2024 – 2026",
    title: "Certificate of Appreciation — Editor (Creative & Content)",
    subtitle:
      "Honored for creative direction, content impact, and student leadership in the NIAT Generative AI Club.",
    issuer: "NIAT GENAI CLUB",
    href: "https://drive.google.com/file/d/1tV223b80yVN8W7abUEP_VpZzMkUkk7oN/view?usp=sharing",
    image: "/images/cert-genai-club.jpg",
  },
];

const CONTACT_LINKS = [
  { label: "EMAIL", value: "dhaman211@gmail.com", href: "mailto:dhaman211@gmail.com" },
  {
    label: "LINKEDIN",
    value: "dhaman-manikanth",
    href: "https://www.linkedin.com/in/dhaman-manikanth",
  },
  {
    label: "INSTAGRAM",
    value: "@dhaman_manikanth",
    href: "https://www.instagram.com/dhaman_manikanth/",
  },
  {
    label: "YOUTUBE",
    value: "@Dhaman_explores",
    href: "https://www.youtube.com/@Dhaman_explores",
  },
];

function SectionHeader({
  index,
  label,
}: {
  index: string;
  label: string;
}) {
  return (
    <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-3 font-label text-[11px] font-bold uppercase tracking-[0.2em]">
      <span className="text-[#8E8E98]">·{index}</span>
      <span className="text-[#FF3B30]">{label}</span>
      <span className="text-[#8E8E98]">© 2026</span>
    </div>
  );
}

export default function PortfolioPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#09090B] text-white">
      <CursorGlow />
      <Navbar />

      <main className="relative z-10">
        {/* HERO — Edge-to-Edge Condensed Name + Atmospheric Backdrop (00:00-00:02) */}
        <section className="relative overflow-hidden border-b border-white/10 px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-12">
          {/* Atmospheric Crimson & Cobalt Glows */}
          <div
            aria-hidden="true"
            className="animate-blob-1 pointer-events-none absolute -right-20 -top-16 h-96 w-96 rounded-full bg-[#FF3B30]/25 blur-[140px] sm:h-[520px] sm:w-[520px]"
          />
          <div
            aria-hidden="true"
            className="animate-blob-2 pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#2563EB]/20 blur-[130px] sm:h-[440px] sm:w-[440px]"
          />

          <div className="relative mx-auto max-w-7xl">
            {/* Giant Edge-to-Edge Condensed Name */}
            <h1 className="font-display text-[13vw] font-extrabold uppercase leading-[0.84] tracking-tight text-white/95 sm:text-[11vw] lg:text-[9.5rem]">
              DHAMAN MANIKANTH
            </h1>

            {/* 3-Column Role Micro-Labels */}
            <div className="mt-4 grid grid-cols-1 gap-2 border-t border-white/15 pt-3 font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8E8E98] sm:grid-cols-3">
              <span>ZOHO &amp; SOFTWARE DEVELOPER</span>
              <span className="sm:text-center">WORKFLOW AUTOMATION</span>
              <span className="sm:text-right">AI CREATIVE TECHNOLOGIST</span>
            </div>

            {/* Asymmetric Bottom Hero Row */}
            <div className="mt-14 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-block bg-white p-5 text-[#09090B] sm:p-6">
                  <p className="font-display text-2xl font-extrabold uppercase leading-[1.02] tracking-tight sm:text-3xl">
                    BUILDING PRACTICAL SOFTWARE, WORKFLOW AUTOMATIONS, AND
                    AI-POWERED DIGITAL SOLUTIONS.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 bg-[#FF3B30] px-6 py-3 font-label text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-[#09090B]"
                  >
                    VIEW PROJECTS
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#experience"
                    className="inline-flex items-center gap-2 border border-white/20 px-6 py-3 font-label text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-white hover:bg-white hover:text-[#09090B]"
                  >
                    EXPERIENCE
                  </a>
                  <a
                    href="/Dhaman-Manikanth-Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/20 px-6 py-3 font-label text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#FF3B30] hover:bg-[#FF3B30] hover:text-white"
                  >
                    RESUME (PDF)
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://manify-media.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/15 px-5 py-3 font-label text-xs font-bold uppercase tracking-[0.16em] text-[#8E8E98] transition-colors hover:border-[#FF3B30] hover:text-white"
                  >
                    MANIFY MEDIA
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Stacked 20 / 26 Year & Location */}
              <div className="flex items-end justify-between lg:col-span-5 lg:justify-end lg:gap-10">
                <div className="font-label text-[11px] uppercase tracking-[0.18em] text-[#8E8E98]">
                  <p>B.SC. COMPUTER SCIENCE</p>
                  <p className="mt-1 text-white">BITS PILANI · HYDERABAD</p>
                </div>
                <div className="font-display text-6xl font-extrabold leading-[0.82] tracking-tight text-white sm:text-8xl">
                  20
                  <br />
                  26
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 01 · ABOUT ME (00:03-00:05 & 00:42-00:44) */}
        <RevealSection
          id="about"
          className="border-b border-white/10 px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeader index="01" label="ABOUT ME" />

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-label text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF3B30]">
                  PROFILE &amp; FOCUS
                </p>
                <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl">
                  LEARNING BY DOING. TURNING IDEAS INTO PRACTICAL OUTCOMES.
                </h2>
              </div>

              <div className="lg:col-span-8">
                <p className="font-display text-2xl font-bold uppercase leading-[1.15] tracking-wide text-white/95 sm:text-3xl">
                  My professional journey is driven by my interest in
                  technology, business problem-solving, and building practical
                  solutions using emerging technologies.
                </p>
                <p className="mt-5 text-sm leading-relaxed text-[#8E8E98] sm:text-base">
                  I have explored different areas of the technology industry —
                  from business application development in the Zoho ecosystem
                  and workflow automation to generative AI, web platforms, and
                  creative production. I believe technology is most valuable
                  when it creates real impact, and I approach every opportunity
                  with curiosity, hands-on experimentation, and a strong focus
                  on execution.
                </p>

                {/* Areas of Professional Interest */}
                <div className="mt-7">
                  <p className="font-label text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF3B30]">
                    AREAS OF PROFESSIONAL INTEREST
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {PROFESSIONAL_INTERESTS.map((interest) => (
                      <span
                        key={interest}
                        className="border border-white/15 bg-[#111114] px-3 py-1.5 font-label text-[11px] font-semibold uppercase tracking-wider text-white/90"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 4-Column Stat Strip matching 00:43 */}
                <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
                  <div>
                    <div className="font-display text-4xl font-extrabold text-white sm:text-5xl">
                      60%
                    </div>
                    <p className="mt-1 font-label text-[11px] uppercase tracking-wider text-[#8E8E98]">
                      Manual sheets reduced
                    </p>
                  </div>
                  <div>
                    <div className="font-display text-4xl font-extrabold text-white sm:text-5xl">
                      6+
                    </div>
                    <p className="mt-1 font-label text-[11px] uppercase tracking-wider text-[#8E8E98]">
                      Apps &amp; projects shipped
                    </p>
                  </div>
                  <div>
                    <div className="font-display text-4xl font-extrabold text-white sm:text-5xl">
                      8+
                    </div>
                    <p className="mt-1 font-label text-[11px] uppercase tracking-wider text-[#8E8E98]">
                      Zoho apps integrated
                    </p>
                  </div>
                  <div>
                    <div className="font-display text-4xl font-extrabold text-white sm:text-5xl">
                      2
                    </div>
                    <p className="mt-1 font-label text-[11px] uppercase tracking-wider text-[#8E8E98]">
                      Languages (ENG · TEL)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* 02 · SELECTED WORK & VAULT (00:12-00:14) */}
        <RevealSection
          id="work"
          className="border-b border-white/10 px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeader index="02" label="SELECTED WORK" />

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl">
                PROJECTS &amp; PRODUCTIONS
              </h2>
              <p className="max-w-sm text-sm text-[#8E8E98]">
                Developer tools, web platforms, and AI creative productions.
                Hover any card and click to explore.
              </p>
            </div>

            <WorkShowcase
              projects={PROJECTS}
              reels={VIDEO_REELS}
              visuals={BRAND_VISUALS}
            />
          </div>
        </RevealSection>

        {/* 03 · INTERACTIVE CAPABILITIES & TOOLKIT (00:15-00:21) */}
        <RevealSection
          id="toolkit"
          className="border-b border-white/10 px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeader index="03" label="CAPABILITIES & STACK" />
            <ToolkitSwitcher items={TOOLKIT_ITEMS} />
          </div>
        </RevealSection>

        {/* 04 · MY PROCESS BANNERS (00:22-00:27) */}
        <RevealSection
          id="process"
          className="border-b border-white/10 px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeader index="04" label="MY PROCESS" />

            <div className="space-y-4">
              {PROCESS_BANNERS.map((item) => (
                <div
                  key={item.step}
                  className={`relative overflow-hidden border border-white/10 bg-gradient-to-r p-7 sm:p-10 ${item.gradient}`}
                >
                  <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                      <span className="font-display text-6xl font-extrabold leading-none text-white sm:text-7xl">
                        {item.step}
                      </span>
                      <h3 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
                        {item.title}
                      </h3>
                    </div>
                    <p className="max-w-md text-sm leading-relaxed text-[#C4C4CC]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* 05 · PROFESSIONAL EXPERIENCE (00:46) */}
        <RevealSection
          id="experience"
          className="border-b border-white/10 px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeader index="05" label="PROFESSIONAL EXPERIENCE" />

            <div className="divide-y divide-white/10 border-y border-white/10">
              {EXPERIENCE_ROWS.map((exp) => (
                <div
                  key={`${exp.org}-${exp.role}`}
                  className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
                >
                  <div className="font-label text-xs font-bold uppercase tracking-[0.16em] text-[#8E8E98] md:col-span-3">
                    {exp.period}
                  </div>
                  <div className="md:col-span-6">
                    <h3 className="font-display text-2xl font-extrabold uppercase tracking-wide text-white sm:text-3xl">
                      {exp.role}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#8E8E98]">
                      {exp.description}
                    </p>
                  </div>
                  <div className="font-label text-xs font-bold uppercase tracking-[0.16em] text-[#FF3B30] md:col-span-3 md:text-right">
                    {exp.org}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* 06 · RECOGNITION & CREDENTIALS (00:54) */}
        <RevealSection
          id="recognition"
          className="border-b border-white/10 px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeader index="06" label="CREDENTIALS & RECOGNITION" />
            <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              VERIFIED CERTIFICATIONS &amp; AWARDS
            </h2>
            <RecognitionList items={RECOGNITIONS} />
          </div>
        </RevealSection>

        {/* PRE-FOOTER CTA & CONTACT (00:34-00:37 & 01:04-01:07) */}
        <RevealSection id="contact" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl">
            {/* Dramatic Crimson/Dark Banner */}
            <div className="relative mb-16 overflow-hidden border border-white/15 bg-gradient-to-r from-[#140A12] via-[#2B0C14] to-[#FF3B30]/35 p-8 sm:p-14">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-[#FF3B30]">
                    / OPEN FOR OPPORTUNITIES
                  </p>
                  <h2 className="mt-2 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl">
                    LET&apos;S BUILD SOMETHING PRACTICAL.
                  </h2>
                </div>
                <a
                  href="mailto:dhaman211@gmail.com"
                  className="inline-flex shrink-0 items-center gap-2 self-start bg-white px-6 py-3.5 font-label text-xs font-bold uppercase tracking-[0.16em] text-[#09090B] transition-colors hover:bg-[#FF3B30] hover:text-white sm:self-center"
                >
                  GET IN TOUCH
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Split Contact Links */}
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h3 className="font-display text-5xl font-extrabold uppercase tracking-tight text-white sm:text-6xl">
                  LET&apos;S TALK
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#8E8E98]">
                  Available for Zoho development, software/web engineering,
                  workflow automation, and AI creative collaborations.
                </p>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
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
                    className="group flex items-center justify-between py-4 transition-colors hover:bg-white/[0.02]"
                  >
                    <div>
                      <span className="block font-label text-[10px] font-bold uppercase tracking-[0.2em] text-[#8E8E98]">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block font-display text-xl font-bold uppercase tracking-wide text-white transition-colors group-hover:text-[#FF3B30] sm:text-2xl">
                        {item.value}
                      </span>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-[#8E8E98] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FF3B30]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </RevealSection>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#09090B] px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-extrabold uppercase tracking-wider text-white">
              DHAMAN MANIKANTH<span className="text-[#FF3B30]">.</span>
            </p>
            <p className="mt-1 text-xs text-[#8E8E98]">
              © 2026 Goli Dhaman Manikanth · Hyderabad, India
            </p>
          </div>

          <a
            href="#"
            className="font-label text-[11px] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:text-[#FF3B30]"
          >
            BACK TO TOP ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
