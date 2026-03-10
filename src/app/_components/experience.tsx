"use client"

import { SectionHeading } from "./section-heading"
import { GlowCard } from "./glowCard"
import { useScrollAnimation } from "./use-scroll-animation"
import { cn } from "@/lib/utils"
import { Briefcase } from "lucide-react"

const experiences = [
  {
    title: "AI Software Developer",
    company: "CMGI Sdn Bhd",
    location: "Kota Damansara",
    period: "Jan 2025 - Present",
    description: [
      "Designed and developed web applications for internal tools and client-facing solutions using React, Next.js, and Java.",
      "Built and maintained a WhatsApp-integrated AI chatbot using Large Language Models (LLMs) and RAG pipelines to automate helpdesk support and improve contextual understanding.",
      "Collaborated with cross-functional teams to gather requirements, implement new features, and improve system performance.",
      "Participated in the full software development life cycle from planning to deployment.",
    ],
    tags: ["React", "Next.js", "Java", "LLM", "RAG", "WhatsApp API"],
    current: true,
  },
  {
    title: "Intern",
    company: "CMGI Sdn Bhd",
    location: "Kota Damansara",
    period: "Jun 2024 - Nov 2024",
    description: [
      "Assisted in the development of helpdesk chatbot features, including message handling and API workflows.",
      "Supported testing and debugging of web applications and chatbot responses to ensure quality and accuracy.",
      "Gained hands-on experience in using tools like Postman, version control systems (Git), and agile development processes.",
      "Worked under the guidance of senior developers to enhance system reliability and performance.",
    ],
    tags: ["Postman", "Git", "API", "Testing", "Agile"],
    current: false,
  },
]

function ExperienceCard({
  experience,
  index,
}: {
  experience: (typeof experiences)[0]
  index: number
}) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <GlowCard className="p-6 md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-8">
          {/* Timeline indicator */}
          <div className="flex shrink-0 items-center gap-3 md:w-48 md:flex-col md:items-end md:gap-1">
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-lg border md:h-12 md:w-12",
                experience.current
                  ? "border-primary/50 bg-primary/10 text-primary shadow-[0_0_15px_rgba(0,220,255,0.15)]"
                  : "border-border bg-secondary/50 text-muted-foreground"
              )}
            >
              <Briefcase size={20} />
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              {experience.period}
            </span>
          </div>

          {/* Content */}
          <div className="flex-1">
            <div className="mb-1 flex items-center gap-3">
              <h3 className="text-lg font-bold text-foreground">
                {experience.title}
              </h3>
              {experience.current && (
                <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] text-primary uppercase tracking-wider">
                  Current
                </span>
              )}
            </div>
            <p className="mb-4 font-mono text-sm text-primary/80">
              {experience.company} &mdash; {experience.location}
            </p>
            <ul className="mb-4 flex flex-col gap-2">
              {experience.description.map((item, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              {experience.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border/50 bg-secondary/50 px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </GlowCard>
    </div>
  )
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative px-6 py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading label="Career" title="Work Experience" />
        <div className="flex flex-col gap-8">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.title} experience={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
