"use client";

import { useReveal } from "@/hooks/useReveal";

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const links = [
  {
    icon: MailIcon,
    label: "Email",
    href: "mailto:sthivar9@email.com",
    display: "sthivar9@email.com",
  },
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sthivar-magar-4a59501b9/",
    display: "linkedin.com/in/Sthivar Magar",
  },
  {
    icon: GitHubIcon,
    label: "GitHub",
    href: "https://github.com/sthivar9",
    display: "https://github.com/sthivar9",
  },
];

export default function Contact() {
  const ref = useReveal();

  return (
    <section
      id="contact"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-32"
      style={{ backgroundColor: "var(--bg-2)" }}
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <div className="reveal">
          <p
            className="text-xs font-medium tracking-[0.3em] uppercase mb-4"
            style={{ color: "var(--accent)" }}
          >
            Get in touch
          </p>
          <h2
            className="font-syne font-extrabold mb-4"
            style={{
              fontSize: "clamp(2.5rem, 7vw, 6rem)",
              color: "var(--text)",
              lineHeight: 1.05,
            }}
          >
            Let&apos;s Connect
          </h2>
          <p
            className="max-w-md mx-auto text-base mb-16"
            style={{ color: "var(--text-muted)", lineHeight: 1.8 }}
          >
            Open to opportunities, collaborations, or just a conversation.
            Reach out through any of the channels below.
          </p>
        </div>

        {/* Contact links */}
        <div className="reveal reveal-delay-2 flex flex-col md:flex-row items-center justify-center gap-6">
          {links.map(({ icon: Icon, label, href, display }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="group flex items-center gap-4 px-8 py-5 border transition-all duration-300"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg)",
                color: "var(--text)",
                minWidth: "240px",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.boxShadow =
                  "0 0 24px rgba(200,255,0,0.15)";
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <span style={{ color: "var(--accent)" }}>
                <Icon />
              </span>
              <div className="text-left">
                <p
                  className="text-xs tracking-widest uppercase mb-0.5"
                  style={{ color: "var(--text-muted)" }}
                >
                  {label}
                </p>
                <p className="text-sm font-medium">{display}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div
        className="max-w-6xl mx-auto px-6 mt-24 pt-8 border-t flex items-center justify-between"
        style={{ borderColor: "var(--border)" }}
      >
        <span
          className="font-syne font-bold text-sm"
          style={{ color: "var(--accent)" }}
        >
          SM
        </span>
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
          © {new Date().getFullYear()} Sthivar Magar. All rights reserved.
        </p>
      </div>
    </section>
  );
}
