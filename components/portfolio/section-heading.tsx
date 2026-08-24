'use client'

import { Reveal } from './reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-14 flex flex-col items-start gap-4 md:mb-20">
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium tracking-widest text-primary uppercase">
          <span className="h-1 w-1 rounded-full bg-primary" aria-hidden="true" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-5xl">{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={0.2}>
          <p className="max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
