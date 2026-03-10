"use client"

import { SectionHeading } from "./section-heading"
import { GlowCard } from "./glowCard"
import { useScrollAnimation } from "./use-scroll-animation"
import { cn } from "@/lib/utils"
import { Code, Bot, Wrench } from "lucide-react"

const skillCategories = [
  {
    title: "Web Development",
    icon: Code,
    skills: [
      { name: "React", level: 90 },
      { name: "Next.js", level: 85 },
      { name: "Java (Spring Boot)", level: 80 },
      { name: "Node.js", level: 80 },
      { name: "Go (Golang)", level: 65 },
      { name: "HTML / CSS / JS", level: 90 },
      { name: "SQL", level: 80 },
    ],
  },
  {
    title: "LLM & Chatbot Development",
    icon: Bot,
    skills: [
      { name: "LLM Integration", level: 85 },
      { name: "RAG Pipelines", level: 85 },
      { name: "Prompt Engineering", level: 90 },
      { name: "Dialog Design", level: 80 },
      { name: "Python", level: 85 },
      { name: "WhatsApp Chatbot", level: 80 },
    ],
  },
  {
    title: "API & Tools",
    icon: Wrench,
    skills: [
      { name: "REST API", level: 90 },
      { name: "Postman / HTTPie", level: 85 },
      { name: "Git / GitLab", level: 85 },
      { name: "Docker", level: 70 },
    ],
  },
]

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div ref={ref} className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-secondary-foreground">{name}</span>
        <span className="font-mono text-[10px] text-primary/70">{level}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary/50">
        <div
          className={cn(
            "h-full rounded-full bg-primary/80 shadow-[0_0_8px_rgba(0,220,255,0.3)] transition-all duration-1000 ease-out",
            isVisible ? "" : "!w-0"
          )}
          style={{
            width: isVisible ? `${level}%` : "0%",
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  )
}

function SkillCategory({
  category,
  index,
}: {
  category: (typeof skillCategories)[0]
  index: number
}) {
  const { ref, isVisible } = useScrollAnimation()
  const Icon = category.icon

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <GlowCard className="h-full p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary shadow-[0_0_10px_rgba(0,220,255,0.1)]">
            <Icon size={20} />
          </div>
          <h3 className="font-mono text-sm font-bold tracking-wide text-foreground uppercase">
            {category.title}
          </h3>
        </div>
        <div className="flex flex-col gap-4">
          {category.skills.map((skill, i) => (
            <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i * 100} />
          ))}
        </div>
      </GlowCard>
    </div>
  )
}

export default function SkillsSection() {
  return (
    <section id="skills" className="relative px-6 py-32">
      {/* Decorative accent */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/20 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-5xl">
        <SectionHeading label="Tech Stack" title="Skills & Expertise" />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <SkillCategory key={cat.title} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
