'use client'

import { Award, BookOpen, GraduationCap } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const coursework = [
  'Deep Learning',
  'Artificial Intelligence',
  'Computer Vision',
  'Machine Learning',
  'Digital Signal Processing',
  'Medical Imaging',
  'Data Structures & Algorithms',
  'Linear Algebra',
  'Probability & Statistics',
  'Biomedical Instrumentation',
]

const highlights = [
  'GPA: 3.88 / 4.00',
  'Focus: Deep Learning, Artificial Intelligence, Computer Vision',
  // 'Surpassed a published CVPR 2016 benchmark by +9.95% in a course-driven reimplementation',
  // 'Ongoing research collaboration with teaching assistants at a German university',
]

export function Education() {
  return (
    <section id="education" className="relative mx-auto max-w-6xl px-6 py-24 md:py-36">
      <SectionHeading
        eyebrow="Foundation"
        title="Education"
        description="An engineering education built on mathematics, medicine, and computer science — with a focus on deep learning, computer vision, and biomedical systems."
      />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <div className="flex h-full flex-col gap-6 rounded-2xl border border-border bg-card p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">
                  B.Sc. Systems and Biomedical Engineering
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Cairo University — Faculty of Engineering · Giza, Egypt
                </p>
                <p className="mt-1 font-mono text-xs tracking-wider text-primary">
                  2022 — 2027 (expected)
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <BookOpen className="h-4 w-4 text-primary" aria-hidden="true" />
                Relevant Coursework
              </h4>
              <ul className="flex flex-wrap gap-2">
                {coursework.map((course) => (
                  <li
                    key={course}
                    className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="flex h-full flex-col gap-5 rounded-2xl border border-border bg-card p-8">
            <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Award className="h-4 w-4 text-primary" aria-hidden="true" />
              Academic Highlights
            </h4>
            <ul className="flex flex-col gap-4">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
