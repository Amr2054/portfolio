'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { BadgeCheck } from 'lucide-react'
import { SectionHeading } from './section-heading'

const certificates = [
  { title: 'Diffusion Models Course', issuer: 'Hugging Face', year: '2026' },
  { title: 'PyTorch for Deep Learning', issuer: 'DeepLearning.AI', year: '2026' },
  { title: 'Machine Learning Specialist', issuer: 'CSkilled Academy', year: '2025' },
]

export function Certificates() {
  const reduce = useReducedMotion()

  return (
    <section id="certificates" className="relative mx-auto max-w-6xl px-6 py-24 md:py-36">
      <SectionHeading
        eyebrow="Credentials"
        title="Certificates"
        description="Formal milestones along a self-driven learning path."
      />

      <div
        className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:thin]"
        role="list"
        aria-label="Certificates"
      >
        {certificates.map((cert, i) => (
          <motion.div
            key={cert.title}
            role="listitem"
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: 40 }}
            whileInView={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="flex w-72 shrink-0 snap-start flex-col gap-4 rounded-2xl border border-border bg-card p-6 transition-colors duration-500 hover:border-primary/25"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <BadgeCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="font-semibold tracking-tight text-balance">{cert.title}</h3>
              <p className="text-sm text-muted-foreground">{cert.issuer}</p>
            </div>
            <p className="mt-auto font-mono text-xs tracking-wider text-primary">{cert.year}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
