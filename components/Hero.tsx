import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ paddingTop: "4rem" }}
    >
      {/* Background grid lines */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(var(--text) 1px, transparent 1px), linear-gradient(90deg, var(--text) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Accent blob */}
      <div
        className="absolute right-[-10%] top-[20%] w-96 h-96 rounded-full blur-3xl opacity-10"
        style={{ backgroundColor: "var(--accent)" }}
      />

      <div className="max-w-6xl mx-auto px-6 w-full">
        {/* Eyebrow */}
        <p
          className="animate-fade-up delay-100 text-xs font-medium tracking-[0.3em] uppercase mb-6"
          style={{ color: "var(--accent)" }}
        >
          Portfolio
        </p>

        {/* Name */}
        <h1
          className="animate-fade-up delay-200 font-syne font-extrabold leading-none tracking-tight"
          style={{
            fontSize: "clamp(3.5rem, 10vw, 9rem)",
            color: "var(--text)",
          }}
        >
          Sthivar
          <br />
          <span style={{ color: "var(--accent)" }} className="accent-glow">
            Magar
          </span>
        </h1>

        {/* Role */}
        <p
          className="animate-fade-up delay-500 mt-6 font-syne font-semibold text-2xl md:text-3xl"
          style={{ color: "var(--text-muted)" }}
        >
          M.Sc. Information Technology
        </p>

        {/* Tagline */}
        <p
          className="animate-fade-up delay-700 mt-4 text-base md:text-lg max-w-lg"
          style={{ color: "var(--text-muted)", lineHeight: 1.7 }}
        >
          Developer with a passion for building practical, meaningful software — from AI apps to mobile solutions.
        </p>

        {/* Divider */}
        <div
          className="animate-fade-up delay-900 mt-10 h-px w-24"
          style={{ backgroundColor: "var(--accent)" }}
        />
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-slow"
        style={{ color: "var(--text-muted)" }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={18} />
      </a>
    </section>
  );
}
