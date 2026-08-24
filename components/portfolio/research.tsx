'use client'

import {
  Activity,
  Boxes,
  Braces,
  Cpu,
  Eye,
  Gauge,
  HeartPulse,
  Minimize2,
  Workflow,
} from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const interests = [
  { icon: HeartPulse, title: 'Medical AI', text: 'Clinically trustworthy models for diagnosis and monitoring.' },
  { icon: Eye, title: 'Computer Vision', text: 'Perception systems that understand medical and natural imagery.' },
  { icon: Boxes, title: 'Transformers', text: 'Attention-based architectures across vision and language.' },
  { icon: Braces, title: 'Large Language Models', text: 'Grounded, domain-adapted LLMs for specialized knowledge.' },
  { icon: Gauge, title: 'Efficient Deep Learning', text: 'Doing more with less compute, data, and energy.' },
  { icon: Minimize2, title: 'Model Optimization & Quantization', text: 'Compressing networks without losing what matters.' },
  // { icon: Cpu, title: 'Edge AI', text: 'Intelligence that runs where the data is — on-device.' },
  { icon: Workflow, title: 'MLOps', text: 'Reliable pipelines from experiment to production.' },
  // { icon: Activity, title: 'Biosignal Intelligence', text: 'Learning from the body\u2019s own signals in real time.' },
]

export function Research() {
  return (
    <section id="research" className="relative mx-auto max-w-6xl px-6 py-24 md:py-36">
      <SectionHeading
        eyebrow="Looking Forward"
        title="Where I’m headed next"
        description="These are the frontiers I’m working toward — the goals that guide what I learn and build today."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {interests.map((interest, i) => (
          <Reveal key={interest.title} delay={(i % 3) * 0.08}>
            <div className="group flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:border-primary/25">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-500 group-hover:scale-110">
                <interest.icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="font-semibold tracking-tight">{interest.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{interest.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
