"use client";

import { useReveal } from "@/hooks/useReveal";

const skillGroups = [
  {
    category: "Programming Languages",
    skills: ["C/C++", "Python", "Java", "JavaScript", "TypeScript", "C#"],
  },
  {
    category: "Frameworks & Technologies",
    skills: ["Next.js", "React", "Flutter", "Node.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Unreal Engine", "Excel"],
  },
  {
    category: "Soft Skills",
    skills: ["Typing", "Communication", "Teamwork", "Problem Solving", "Project Planning"],
  },
];

export default function Skills() {
  const ref = useReveal();

  return (
    <section
      id="skills"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-32"
      style={{ backgroundColor: "var(--bg-2)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative">
          {/* Background number */}
          <span
            className="absolute -top-8 -left-4 font-syne font-extrabold select-none pointer-events-none"
            style={{
              fontSize: "clamp(6rem, 15vw, 12rem)",
              color: "rgba(255,255,255,0.03)",
              lineHeight: 1,
            }}
          >
            02
          </span>

          {/* Heading */}
          <div className="reveal relative" style={{ zIndex: 1 }}>
            <p
              className="text-xs font-medium tracking-[0.3em] uppercase mb-3"
              style={{ color: "var(--accent)" }}
            >
              What I know
            </p>
            <h2
              className="font-syne font-bold text-4xl md:text-5xl mb-16"
              style={{ color: "var(--text)" }}
            >
              Skills
            </h2>
          </div>

          {/* Skill groups */}
          <div className="grid md:grid-cols-2 gap-12 relative" style={{ zIndex: 1 }}>
            {skillGroups.map((group, i) => (
              <div
                key={group.category}
                className={`reveal reveal-delay-${i + 1}`}
              >
                <p
                  className="text-xs font-semibold tracking-[0.25em] uppercase mb-4"
                  style={{ color: "var(--text-muted)" }}
                >
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="skill-tag px-4 py-2 text-sm font-medium rounded-sm"
                      style={{
                        backgroundColor: "var(--bg)",
                        color: "var(--text)",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
