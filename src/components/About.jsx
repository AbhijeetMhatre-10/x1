import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrainCircuit, Layers, Rocket } from "lucide-react";
import { STATS } from "../data/projects";

gsap.registerPlugin(ScrollTrigger);

const CAPABILITIES = [
  {
    icon: Layers,
    title: "Full-Stack MERN Engineering",
    description:
      "Responsive React, Next.js & Redux Toolkit frontends paired with Node.js, Express, MongoDB schemas, and HTTP-only JWT refresh auth.",
    cardBg: "#9ED3DC",
    iconBg: "#CA6180",
    iconColor: "#F7FFE0",
  },
  {
    icon: BrainCircuit,
    title: "Applied AI & Agentic Workflows",
    description:
      "Integrating Google Gemini Vision, OpenAI & Groq APIs with self-hosted n8n agents, Redis chat memory, and SerpApi web retrieval.",
    cardBg: "#FCB7C7",
    iconBg: "#F7FFE0",
    iconColor: "#CA6180",
  },
  {
    icon: Rocket,
    title: "End-to-End Shipping",
    description:
      "Interactive Tailwind CSS interfaces powered by Framer Motion, GSAP, and Lenis — deployed live on Vercel, Render, and MongoDB Atlas.",
    cardBg: "#CA6180",
    iconBg: "#9ED3DC",
    iconColor: "#3B1826",
    dark: true,
  },
];

export default function About() {
  const sectionRef = useRef(null);
  const isMotionOn = useSelector((state) => state.app.isMotionOn);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !isMotionOn) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [isMotionOn]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full overflow-hidden border-t-2 border-[#CA6180]/20 bg-[#F7FFE0] py-14 text-[#3B1826] sm:py-24 lg:py-24"
    >
      {/* Subtle decorative cyan & pink shapes */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#9ED3DC]/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#FCB7C7]/45 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-340 px-4 sm:px-8 lg:px-12">
        {/* Eyebrow */}
        <div className="about-reveal font-mono-tech mb-6 flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] text-[#CA6180] uppercase sm:mb-8 sm:text-[11px] sm:tracking-[0.26em]">
          <span className="h-0.5 w-8 bg-[#CA6180] sm:w-10" />
          <span>01 / About &amp; Capabilities</span>
        </div>

        {/* Split Editorial Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="min-w-0 lg:col-span-7">
            <h2 className="about-reveal font-ciclo text-[clamp(1.65rem,4.6vw,3.95rem)] leading-[1.06] font-black tracking-tight text-[#CA6180] uppercase">
              Shipping{" "}
              <span className="font-normal tracking-normal normal-case text-[#3B1826] underline decoration-[#9ED3DC] decoration-[5px] underline-offset-4 sm:decoration-[6px]">
                intelligent
              </span>{" "}
              web apps that feel{" "}
              <span className="mt-1 inline-block rounded-2xl bg-[#FCB7C7] px-2.5 py-0.5 text-[#3B1826] sm:mt-0 sm:px-3">
                alive.
              </span>
            </h2>

            <div className="about-reveal mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-[#3B1826]/90 sm:text-lg">
              <p>
                I&apos;m Abhijeet Mhatre, a final-year AI &amp; DS student and
                Full-Stack MERN Developer focused on turning product ideas into
                deployed, production-ready web apps. I pair dependable Node.js
                and MongoDB backends with responsive interfaces.
              </p>
              <p className="text-[#5E2E42]">
                From Gemini Vision ingredient detection and OpenAI-powered
                finance trackers to self-hosted n8n AI agents and performance
                visualizers, every build prioritizes speed, clarity, and smooth
                user interactions.
              </p>
            </div>

            {/* 3 Stat / Highlight Blocks */}
            <div className="about-reveal mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {STATS.map((stat, idx) => {
                const accents = ["#CA6180", "#9ED3DC", "#FCB7C7"];
                return (
                  <div
                    key={stat.label}
                    className="group relative overflow-hidden rounded-2xl border-2 border-[#3B1826]/12 bg-white/70 p-4 shadow-[0_10px_30px_rgba(202,97,128,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#CA6180]/60 sm:p-5"
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-1.5"
                      style={{ backgroundColor: accents[idx % accents.length] }}
                    />
                    <p className="font-ciclo mt-1 text-2xl font-black tracking-tight text-[#CA6180] sm:text-[1.7rem]">
                      {stat.value}
                    </p>
                    <p className="font-mono-tech mt-1 text-[11px] font-semibold tracking-widest text-[#3B1826] uppercase">
                      {stat.label}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#5E2E42]">
                      {stat.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Color-Blocked Capability Cards */}
          <div className="flex flex-col justify-evenly gap-4 lg:col-span-5">
            {CAPABILITIES.map(
              (
                {
                  icon: Icon,
                  title,
                  description,
                  cardBg,
                  iconBg,
                  iconColor,
                  dark,
                },
                idx,
              ) => (
                <div
                  key={title}
                  className="about-reveal group relative overflow-hidden rounded-2xl border-2 border-[#3B1826]/12 p-4 shadow-[0_14px_34px_rgba(59,24,38,0.1)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(59,24,38,0.16)] sm:rounded-3xl sm:p-6"
                  style={{ backgroundColor: cardBg }}
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-md transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3 sm:h-12 sm:w-12 sm:rounded-2xl"
                      style={{ backgroundColor: iconBg, color: iconColor }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span
                        className={`font-mono-tech text-[10px] font-semibold tracking-[0.2em] uppercase ${
                          dark ? "text-[#F7FFE0]/80" : "text-[#3B1826]/70"
                        }`}
                      >
                        0{idx + 1} / Core Pillar
                      </span>
                      <h3
                        className={`font-ciclo mt-1 text-base font-black sm:text-lg ${
                          dark ? "text-[#F7FFE0]" : "text-[#3B1826]"
                        }`}
                      >
                        {title}
                      </h3>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          dark ? "text-[#F7FFE0]/90" : "text-[#3B1826]/85"
                        }`}
                      >
                        {description}
                      </p>
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
