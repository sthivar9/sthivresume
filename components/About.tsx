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
              <p className="font-syne font-semibold text-sm">Nepal</p>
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
                Available For
              </p>
              <p className="font-syne font-semibold text-sm">
                Freelance &amp; Full-time
              </p>
            </div>
          </div>

          {/* Right — bio text */}
          <div className="reveal reveal-delay-2">
            <p
              className="text-lg md:text-xl leading-relaxed mb-6"
              style={{ color: "var(--text-muted)", lineHeight: 1.9 }}
            >
              I&apos;m a developer with a passion for building things that are
              both functional and visually sharp. I care about every detail —
              from the structure of the code to the feel of the interface.
            </p>
            <p
              className="text-lg md:text-xl leading-relaxed mb-6"
              style={{ color: "var(--text-muted)", lineHeight: 1.9 }}
            >
              I thrive in environments where I can solve real problems, learn
              fast, and ship work that people actually use. Good design and clean
              code aren&apos;t at odds — they&apos;re the same thing.
            </p>
            <p
              className="text-lg md:text-xl leading-relaxed"
              style={{ color: "var(--text-muted)", lineHeight: 1.9 }}
            >
              When I&apos;m not building, I&apos;m exploring new technologies,
              contributing to open source, or finding new ways to make the web a
              better place.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
