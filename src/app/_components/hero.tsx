"use client"

import { TypingEffect } from "./typing-effect"
import { Mail, MapPin, Phone, ChevronDown } from "lucide-react"

export default function HeroSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col items-center justify-center px-6"
    >
      {/* Decorative grid lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,220,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,220,255,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Status indicator */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border/50 bg-secondary/50 px-4 py-2 font-mono text-xs text-muted-foreground backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
          </span>
          Available for opportunities
        </div>

        {/* Name */}
        <h1 className="mb-4 text-5xl font-bold tracking-tight text-foreground md:text-7xl lg:text-8xl">
          <span className="text-balance">Too Chin</span>{" "}
          <span className="text-primary drop-shadow-[0_0_20px_rgba(0,220,255,0.3)]">
            Xian
          </span>
        </h1>

        {/* Typing effect role */}
        <div className="mb-8 h-10 font-mono text-xl text-muted-foreground md:text-2xl">
          <TypingEffect
            texts={[
              "AI Software Developer",
              "Full-Stack Engineer",
              "LLM & RAG Specialist",
              "Problem Solver",
            ]}
          />
        </div>

        {/* Summary */}
        <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Results-driven AI Engineer with experience developing web and
          AI-powered applications, including helpdesk support systems integrated
          with large language models and RAG-based approaches. Focused on building
          reliable, maintainable systems that deliver measurable business value.
        </p>

        {/* Contact pills */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:chinxian0221@gmail.com"
            className="group inline-flex items-center gap-2 rounded-full border border-border/50 bg-secondary/30 px-5 py-2.5 font-mono text-xs text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:text-primary hover:shadow-[0_0_15px_rgba(0,220,255,0.1)]"
          >
            <Mail size={14} className="transition-colors group-hover:text-primary" />
            chinxian0221@gmail.com
          </a>
          <a
            href="tel:+60162266223"
            className="group inline-flex items-center gap-2 rounded-full border border-border/50 bg-secondary/30 px-5 py-2.5 font-mono text-xs text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:text-primary hover:shadow-[0_0_15px_rgba(0,220,255,0.1)]"
          >
            <Phone size={14} className="transition-colors group-hover:text-primary" />
            +60 16-226 6223
          </a>
          <span className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-secondary/30 px-5 py-2.5 font-mono text-xs text-muted-foreground backdrop-blur-sm">
            <MapPin size={14} />
            Kuala Lumpur, Malaysia
          </span>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#experience"
        className="absolute bottom-10 flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
        aria-label="Scroll to experience section"
      >
        <span className="font-mono text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} className="animate-bounce" />
      </a>
    </section>
  )
}
