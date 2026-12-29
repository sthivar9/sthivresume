"use client";

import { useReveal } from "@/hooks/useReveal";

const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "Tribhuvan University",
    year: "2020 – 2024",
  },
  {
    degree: "Higher Secondary Education (Science)",
    institution: "Secondary School",
    year: "2018 – 2020",
  },
];

export default function Education() {
  const ref = useReveal();

  return (
    <section
      id="education"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-32 max-w-6xl mx-auto px-6"
    >
      <div className="relative">
        {/* Background number */}
        <span
          className="absolute -top-8 -left-4 font-syne font-extrabold select-none pointer-events-none"
          style={{
            fontSize: "clamp(6rem, 15vw, 12rem)",
            color: "var(--border)",
            lineHeight: 1,
          }}
        >
          03
        </span>

        {/* Heading */}
        <div className="reveal relative" style={{ zIndex: 1 }}>
          <p
            className="text-xs font-medium tracking-[0.3em] uppercase mb-3"
            style={{ color: "var(--accent)" }}
          >
            Background
          </p>
          <h2
            className="font-syne font-bold text-4xl md:text-5xl mb-16"
            style={{ color: "var(--text)" }}
          >
            Education
          </h2>
        </div>

        {/* Timeline */}
        <div
          className="relative pl-8 border-l space-y-12"
          style={{ borderColor: "var(--border)", zIndex: 1 }}
        >
          {education.map((item, i) => (
            <div
              key={item.degree}
              className={`reveal reveal-delay-${i + 1} relative`}
            >
              {/* Timeline dot */}
              <div
                className="absolute -left-[2.35rem] top-1 w-4 h-4 rounded-full border-2"
                style={{
                  borderColor: "var(--accent)",
                  backgroundColor: "var(--bg)",
                }}
              />

              {/* Year badge */}
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-2"
                style={{ color: "var(--accent)" }}
              >
                {item.year}
              </p>

              {/* Degree */}
              <h3
                className="font-syne font-bold text-xl md:text-2xl mb-1"
                style={{ color: "var(--text)" }}
              >
                {item.degree}
              </h3>

              {/* Institution */}
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                {item.institution}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
