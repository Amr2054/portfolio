'use client'

import {
  Code2,
  Cpu,
  Database,
  Eye,
  Layers,
  MessageSquareText,
  Server,
  Sparkles,
  Workflow,
} from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const categories = [
  { icon: Code2, title: 'Programming', skills: ['Python', 'C', 'SQL', 'Java'] },
  {
    icon: Layers,
    title: 'Deep Learning',
    skills: ['PyTorch', 'CNNs', 'RNNs / LSTMs', 'Transformers', 'Vision Transformers', 'Diffusion Models'],
  },
  {
    icon: Cpu,
    title: 'Machine Learning',
    skills: ['Scikit-learn', 'Feature Engineering', 'Model Evaluation', 'Interpretability'],
  },
  {
    icon: Eye,
    title: 'Computer Vision',
    skills: ['OpenCV', 'Image Classification', 'Segmentation', 'Medical Imaging'],
  },
  {
    icon: MessageSquareText,
    title: 'LLMs, RAG & Agents',
    skills: ['LangChain', 'CrewAI', 'OpenAI / Anthropic APIs', 'Ollama', 'Prompt Engineering'],
  },
  {
    icon: Sparkles,
    title: 'Adaptation & Training',
    skills: ['LoRA / PEFT', 'Contrastive Learning', 'Self-Supervised Learning', 'Fine-tuning'],
  },
  { icon: Server, title: 'Backend', skills: ['FastAPI', 'Node.js', 'REST APIs'] },
  { icon: Database, title: 'Databases & Vector Stores', skills: ['PostgreSQL', 'Qdrant', 'FAISS', 'pgvector'] },
  { icon: Workflow, title: 'Infrastructure', skills: ['Docker', 'Git / GitHub', 'Linux'] },
]

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-24 md:py-36">
      <SectionHeading
        eyebrow="Capabilities"
        title="A full-stack AI toolkit"
        description="The tools I reach for daily — from research-grade training loops to deployed inference services."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, i) => (
          <Reveal key={category.title} delay={(i % 3) * 0.08}>
            <div className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:border-primary/25 hover:bg-secondary">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <category.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-semibold tracking-tight">{category.title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground transition-colors duration-300 group-hover:border-primary/15"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
