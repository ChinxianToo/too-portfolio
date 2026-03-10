"use client"

import { useScrollAnimation } from "./use-scroll-animation"
import { cn } from "@/lib/utils"
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react"

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "chinxian0221@gmail.com",
    href: "mailto:chinxian0221@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+60 16-226 6223",
    href: "tel:+60162266223",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Kuala Lumpur, Malaysia",
    href: null,
  },
]

export default function ContactSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="contact" className="relative px-6 py-32">
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/20 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-4xl text-center">
        <div ref={ref}>
          <span
            className={cn(
              "mb-3 inline-block font-mono text-sm tracking-widest text-primary uppercase transition-all duration-700",
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            )}
          >
            {"// "}Contact
          </span>
          <h2
            className={cn(
              "mb-4 text-3xl font-bold tracking-tight text-foreground transition-all duration-700 delay-200 md:text-4xl",
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            )}
          >
            {"Let's Connect"}
          </h2>
          <p
            className={cn(
              "mx-auto mb-12 max-w-lg text-base leading-relaxed text-muted-foreground transition-all duration-700 delay-300",
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            )}
          >
            {"Interested in collaborating or have a project in mind? I'd love to hear from you."}
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            {contactLinks.map((link, i) => {
              const Icon = link.icon
              const Wrapper = link.href ? "a" : "div"
              const wrapperProps = link.href
                ? { href: link.href, target: link.href.startsWith("mailto") ? undefined : "_blank", rel: "noopener noreferrer" }
                : {}

              return (
                <Wrapper
                  key={link.label}
                  {...wrapperProps}
                  className={cn(
                    "group flex flex-col items-center gap-3 rounded-xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(0,220,255,0.08)]",
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0"
                  )}
                  style={{ transitionDelay: `${(i + 2) * 150}ms` }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(0,220,255,0.2)]">
                    <Icon size={22} />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                    {link.label}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-foreground transition-colors group-hover:text-primary">
                    {link.value}
                    {link.href && <ExternalLink size={12} className="opacity-0 transition-opacity group-hover:opacity-100" />}
                  </span>
                </Wrapper>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
