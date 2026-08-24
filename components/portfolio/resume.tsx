'use client'

import { Download, FileText } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { asset } from '@/lib/asset'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const highlights = [
  'Research-grade deep learning: a CVPR reimplementation beaten by +9.95%, and a from-scratch LoRA framework at 0.94 Dice',
  'Production RAG systems with FastAPI, Docker, Qdrant/pgvector and multi-provider LLMs',
  'ML internship experience at FlyRank AI over large-scale search intelligence datasets',
  'B.Sc. Systems & Biomedical Engineering at Cairo University — GPA 3.88/4.00',
]

export function Resume() {
  return (
    <section id="resume" className="relative mx-auto max-w-6xl px-6 py-24 md:py-36">
      <SectionHeading
        eyebrow="Resume"
        title="The full picture, on one page"
        description="A concise summary of my education, experience, and projects — ready for your team."
      />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        {/* Resume preview */}
        <Reveal>
          <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-colors duration-500 hover:border-primary/25">
            <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-primary/8 blur-3xl" aria-hidden="true" />
            <div className="relative flex flex-col gap-5">
              <div className="flex items-center gap-3 border-b border-border pb-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-heading font-semibold">Amr Ahmed — Resume</p>
                  <p className="text-xs text-muted-foreground">PDF · 1 page · Updated 2026</p>
                </div>
              </div>
              {/* Stylized document lines */}
              <div className="flex flex-col gap-3" aria-hidden="true">
                <div className="h-2.5 w-2/5 rounded-full bg-foreground/20" />
                <div className="h-2 w-full rounded-full bg-foreground/8" />
                <div className="h-2 w-11/12 rounded-full bg-foreground/8" />
                <div className="h-2 w-4/5 rounded-full bg-foreground/8" />
                <div className="mt-2 h-2.5 w-1/3 rounded-full bg-primary/30" />
                <div className="h-2 w-full rounded-full bg-foreground/8" />
                <div className="h-2 w-10/12 rounded-full bg-foreground/8" />
                <div className="mt-2 h-2.5 w-2/5 rounded-full bg-foreground/20" />
                <div className="h-2 w-9/12 rounded-full bg-foreground/8" />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Highlights + download */}
        <Reveal delay={0.15}>
          <div className="flex flex-col gap-6">
            <ul className="flex flex-col gap-4">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3 leading-relaxed text-muted-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  {highlight}
                </li>
              ))}
            </ul>
            <a
              href={asset("/Amr_Ahmed_CV.pdf")}
              download="Amr_Ahmed_CV.pdf"
              className={buttonVariants({ size: 'lg', className: 'w-fit rounded-full' })}
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
