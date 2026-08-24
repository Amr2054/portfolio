'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const experiences = [
  {
    period: 'Jun 2026 — Aug 2026',
    role: 'Machine Learning Intern',
    org: 'FlyRank AI',
    type: 'Remote · Internship',
    description:
      'Built reproducible ML workflows in Python and scikit-learn over large-scale search intelligence datasets — covering feature engineering, model training, and evaluation — and analyzed search performance signals to produce data-driven content optimization recommendations delivered to the product team.',
  },
  {
    period: 'Jul 2025 — Dec 2025',
    role: 'Data Science Trainee',
    org: 'Digital Egypt Pioneers Initiative',
    type: 'Hybrid · Training',
    description:
      'Completed an intensive applied data science program in Python, SQL, statistics, and machine learning, delivering end-to-end predictive modeling projects on real-world datasets from data cleaning and feature engineering through model selection and evaluation.',
  },
  {
    period: 'Jul 2025 — Sep 2025',
    role: 'Assistive Technology Intern',
    org: 'NAID',
    type: 'Internship',
    description:
      'Worked on innovative technology solutions for individuals with disabilities, focusing on biomedical applications.',
  },
  {
    period: 'Jul 2024 — Aug 2024',
    role: 'Data Management Intern',
    org: 'Summit Technology Solutions',
    type: 'Internship',
    description:
      'Gained hands-on experience working with large-scale Oracle data systems using SQL.',
  },
]

export function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-6 py-24 md:py-36">
      <SectionHeading
        eyebrow="The Journey"
        title="Experience that shaped me"
        description="Internships and applied training — each step added a new dimension to how I build."
      />

      <div ref={ref} className="relative pl-8 md:pl-12">
        {/* Animated timeline line */}
        <div className="absolute top-0 bottom-0 left-2 w-px bg-border md:left-3" aria-hidden="true" />
        <motion.div
          className="absolute top-0 bottom-0 left-2 w-px origin-top bg-primary md:left-3"
          style={{ scaleY: lineScale }}
          aria-hidden="true"
        />

        <ol className="flex flex-col gap-12 md:gap-16">
          {experiences.map((exp) => (
            <li key={exp.role} className="relative">
              {/* Timeline dot */}
              <span
                className="absolute top-1.5 -left-8 flex h-4 w-4 items-center justify-center md:-left-12"
                aria-hidden="true"
              >
                <span className="absolute left-1 h-2.5 w-2.5 rounded-full border-2 border-primary bg-background md:left-2" />
              </span>

              <Reveal>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs tracking-wider text-primary">{exp.period}</span>
                    <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
                      {exp.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight">{exp.role}</h3>
                  <p className="text-sm font-medium text-muted-foreground">{exp.org}</p>
                  <p className="max-w-2xl leading-relaxed text-pretty text-muted-foreground">{exp.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
