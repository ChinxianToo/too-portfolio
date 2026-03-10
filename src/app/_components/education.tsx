"use client"

import { SectionHeading } from "./section-heading"
import { GlowCard } from "./glowCard"
import { useScrollAnimation } from "./use-scroll-animation"
import { cn } from "@/lib/utils"
import { GraduationCap, Award, Trophy } from "lucide-react"

const achievements = [
  {
    icon: Trophy,
    label: "CGPA",
    value: "3.7 / 4.0",
  },
  {
    icon: Award,
    label: "President's List",
    value: "Awards",
  },
  {
    icon: Award,
    label: "Dean's List",
    value: "Awards",
  },
  {
    icon: GraduationCap,
    label: "Merit Scholarship",
    value: "50%",
  },
]

export default function EducationSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="education" className="relative px-6 py-32">
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/20 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-4xl">
        <SectionHeading label="Academic" title="Education" />

        <div
          ref={ref}
          className={cn(
            "transition-all duration-700",
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          <GlowCard className="p-6 md:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-8">
              {/* Icon */}
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary shadow-[0_0_20px_rgba(0,220,255,0.15)]">
                <GraduationCap size={28} />
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="mb-1 text-lg font-bold text-foreground">
                  Bachelor of Computer Science in Data Science
                </h3>
                <p className="mb-1 font-mono text-sm text-primary/80">
                  Tunku Abdul Rahman University of Management and Technology
                </p>
                <p className="mb-2 font-mono text-xs text-muted-foreground">
                  Setapak, Kuala Lumpur
                </p>
                <span className="inline-block rounded-full border border-border/50 bg-secondary/50 px-3 py-1 font-mono text-xs text-muted-foreground">
                  Nov 2021 - Nov 2024
                </span>
              </div>
            </div>

            {/* Achievement cards */}
            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              {achievements.map((achievement, i) => {
                const Icon = achievement.icon
                return (
                  <div
                    key={achievement.label}
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-lg border border-border/50 bg-secondary/30 p-4 text-center transition-all duration-700",
                      isVisible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-4 opacity-0"
                    )}
                    style={{ transitionDelay: `${(i + 1) * 200}ms` }}
                  >
                    <Icon size={20} className="text-primary" />
                    <span className="text-lg font-bold text-foreground">
                      {achievement.value}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                      {achievement.label}
                    </span>
                  </div>
                )
              })}
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  )
}
