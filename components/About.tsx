"use client";

import { useReveal } from "@/hooks/useReveal";

export default function About() {
  const ref = useReveal();

  return (
    <section
      id="about"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-32 max-w-6xl mx-auto px-6"
    >
      <div className="relative">
        {/* Large background number */}
        <span
          className="absolute -top-8 -left-4 font-syne font-extrabold select-none pointer-events-none"
          style={{
            fontSize: "clamp(6rem, 15vw, 12rem)",
            color: "var(--border)",
            lineHeight: 1,
            zIndex: 0,
          }}
        >
          01
        </span>

        {/* Section heading */}
        <div className="reveal relative" style={{ zIndex: 1 }}>
          <p
            className="text-xs font-medium tracking-[0.3em] uppercase mb-3"
            style={{ color: "var(--accent)" }}
          >
            Who I am
          </p>
          <h2
            className="font-syne font-bold text-4xl md:text-5xl mb-16"
            style={{ color: "var(--text)" }}
          >
            About Me
          </h2>
        </div>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start relative" style={{ zIndex: 1 }}>
          {/* Left — decorative accent block */}
          <div className="reveal reveal-delay-1 flex flex-col gap-4">
            <div
              className="w-full h-1"
              style={{ backgroundColor: "var(--accent)" }}
            />
            <div
              className="w-16 h-1"
              style={{ backgroundColor: "var(--border)" }}
            />
            <div
              className="mt-4 p-6 border"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-2)",
              }}
            >
              <p
                className="text-xs tracking-widest uppercase mb-1"
                style={{ color: "var(--text-muted)" }}
              >
                Location
              </p>
              <p className="font-syne font-semibold text-sm">Khardi West, Thane, Maharashtra</p>
            </div>
            <div
              className="p-6 border"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-2)",
              }}
            >
              <p
                className="text-xs tracking-widest uppercase mb-1"
                style={{ color: "var(--text-muted)" }}
              >
                Languages
              </p>
              <p className="font-syne font-semibold text-sm">
                English, Marathi, Hindi
              </p>
            </div>
            <div
              className="p-6 border"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-2)",
              }}
            >
              <p
                className="text-xs tracking-widest uppercase mb-1"
                style={{ color: "var(--text-muted)" }}
              >
                Hobbies
              </p>
              <p className="font-syne font-semibold text-sm">
                Bike riding, Exploring new places
              </p>
            </div>
          </div>

          {/* Right — bio text */}
          <div className="reveal reveal-delay-2">
            <p
              className="text-lg md:text-xl leading-relaxed mb-6"
              style={{ color: "var(--text-muted)", lineHeight: 1.9 }}
            >
              I&apos;m a developer pursuing M.Sc. Information Technology at Homi Bhabha State University, Mumbai. I build practical software that solves real problems — from AI-powered web apps to mobile financial tools.
            </p>
            <p
              className="text-lg md:text-xl leading-relaxed mb-6"
              style={{ color: "var(--text-muted)", lineHeight: 1.9 }}
            >
              I care about every layer of a product — the architecture, the interface, and the experience. Clean code and thoughtful design aren&apos;t trade-offs; they go hand in hand.
            </p>
            <p
              className="text-lg md:text-xl leading-relaxed"
              style={{ color: "var(--text-muted)", lineHeight: 1.9 }}
            >
              Outside of coding, I enjoy bike riding and exploring new places — adventure keeps the mind sharp.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
