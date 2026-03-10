"use client"

import { useScrollAnimation } from "./use-scroll-animation"
import { cn } from "@/lib/utils"

export function SectionHeading({ label, title }: { label: string; title: string }) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div ref={ref} className="mb-16 text-center">
      <span
        className={cn(
          "mb-3 inline-block font-mono text-sm tracking-widest text-primary uppercase transition-all duration-700",
          isVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-4 opacity-0"
        )}
      >
        {"// "}
        {label}
      </span>
      <h2
        className={cn(
          "text-3xl font-bold tracking-tight text-foreground transition-all duration-700 delay-200 md:text-4xl",
          isVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-4 opacity-0"
        )}
      >
        {title}
      </h2>
      <div
        className={cn(
          "mx-auto mt-4 h-px w-24 bg-primary/50 transition-all duration-700 delay-400",
          isVisible ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
        )}
        aria-hidden="true"
      />
    </div>
  )
}
