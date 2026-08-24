'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Brain, HeartPulse, Lightbulb, Rocket } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const chapters = [
  {
    icon: Lightbulb,
    title: 'Curiosity',
    text: 'It started with a simple question — how can machines learn to see what doctors see? That question pulled me from circuits and biology into the world of algorithms.',
  },
  {
    icon: Brain,
    title: 'Learning',
    text: 'I taught myself Python, then machine learning, then deep learning — reimplementing published papers line by line until the architectures stopped being diagrams and started being code I could reason about.',
  },
  {
    icon: HeartPulse,
    title: 'Purpose',
    text: 'Biomedical engineering gave me the domain; AI gave me the tools. I work at their intersection — volumetric segmentation, histopathology, clinical data — and the same intuitions carry over anywhere structure hides in messy signals, from medical scans to football tracking data.',
  },
  {
    icon: Rocket,
    title: 'Building',
    text: 'Today I build AI systems end to end: research-grade models in PyTorch on one side, production RAG pipelines with FastAPI, Docker, and vector databases on the other — turning research ideas into software people can actually use.',
  },
]

export function About() {
  const reduce = useReducedMotion()

  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-24 md:py-36">
      <SectionHeading
        eyebrow="The Story"
        title="From curiosity to engineering intelligence"
        description="Every engineer has an origin story. Mine runs through biology, medicine, and mathematics — and ends in code."
      />

      <div className="relative">
        {/* Vertical connector line */}
        <motion.div
          className="absolute top-0 bottom-0 left-5 hidden w-px origin-top bg-gradient-to-b from-primary/50 via-border to-transparent md:block"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          aria-hidden="true"
        />

        <div className="flex flex-col gap-10 md:gap-14">
          {chapters.map((chapter, i) => (
            <Reveal key={chapter.title} delay={reduce ? 0 : i * 0.08}>
              <div className="group flex gap-6 md:pl-0">
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-background text-primary transition-colors duration-500 group-hover:bg-primary/10">
                  <chapter.icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-2 pt-1">
                  <h3 className="text-lg font-semibold tracking-tight md:text-xl">{chapter.title}</h3>
                  <p className="max-w-2xl leading-relaxed text-pretty text-muted-foreground">{chapter.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
