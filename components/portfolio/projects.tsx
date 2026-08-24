'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { GithubIcon } from './brand-icons'
import Image from 'next/image'
import { buttonVariants } from '@/components/ui/button'
import { asset } from '@/lib/asset'
import { SectionHeading } from './section-heading'

type Project = {
  title: string
  description: string
  /** Optional — a generated cover is drawn from the title when omitted. */
  image?: string
  stack: string[]
  metrics: string
  github?: string
  demo?: string
  status?: string
}

const projects: Project[] = [
  {
    title: 'Hierarchical Group Activity Recognition in Volleyball',
    description:
      'Reimplemented the CVPR 2016 paper in modern PyTorch, replacing the original AlexNet/Caffe stack with a ResNet50 + two-stage Person LSTM & Group BiLSTM pipeline that models both individual player actions and team-level dynamics from volleyball footage.',
    image: '/images/project-vision.png',
    stack: ['PyTorch', 'ResNet50', 'LSTM / BiLSTM', 'OpenCV'],
    metrics: '+9.95% over the published CVPR result · surpassed all 8 baselines',
    github: 'https://github.com/Amr2054/Hierarchical-Deep-Temporal-Model-for-Group-Activity-Recognition',
  },
  {
    title: 'LoRA-Based Domain Adaptation of UNETR++',
    description:
      'Engineered a Low-Rank Adaptation framework from scratch to transfer the deep spatial features of UNETR++ — a 42M-parameter Vision Transformer — into a data-scarce 3D segmentation domain without full fine-tuning.',
    image: '/images/project-medical-imaging.png',
    stack: ['PyTorch', 'Vision Transformers', 'LoRA / PEFT', '3D Segmentation'],
    metrics: '0.94 Mean Dice vs. 0.95 full fine-tune · 99.5% fewer trainable params (135k)',
    github: 'https://github.com/Amr2054/UNETR-Finetune',
  },
  {
    title: 'DocuQuery — Multi-LLM RAG Backend',
    description:
      'An asynchronous Retrieval-Augmented Generation backend for bilingual (Arabic/English) document intelligence: ingestion, semantic search, and grounded question answering with multi-provider vector database and LLM support.',
    image: '/images/project-nlp.png',
    stack: ['FastAPI', 'LangChain', 'Qdrant / pgvector', 'PostgreSQL', 'Docker'],
    metrics: 'Bilingual AR/EN ingestion · OpenAI, Cohere & Ollama providers',
    github: 'https://github.com/docu-query-org/docuquery',
  },
  {
    title: 'CancerScope — Explainable ML for Metastatic Tissue',
    description:
      'An automated ML pipeline that bypasses deep learning black boxes by extracting morphological, color, and textural features from histopathologic scans to identify metastatic tissue — every decision traceable to a named feature.',
    image: '/images/project-biosignal.png',
    stack: ['Python', 'OpenCV', 'Scikit-learn', 'GLCM · LBP · SFTA'],
    metrics: '0.9542 ROC AUC · fully interpretable feature set',
    github: 'https://github.com/Amr2054/Histopathologic-Cancer-Detection',
  },
  {
    title: 'Football Tactical Retrieval Engine',
    description:
      'A hierarchical Transformer that maps multi-agent tracking data from the FIFA World Cup 2022 into tactical embeddings for similarity retrieval over plays, trained with supervised contrastive learning on weakly-derived labels. A research collaboration with teaching assistants at a German university.',
    stack: ['PyTorch', 'Transformers', 'Contrastive Learning', 'Sports Analytics'],
    metrics: 'Research collaboration · FIFA World Cup 2022 tracking data',
    github: 'https://github.com/Amr2054/Similar-Group-Activity-Transformer',
    status: 'Ongoing',
  },
]

/** Fallback cover for projects with no screenshot: initials over the section's grid motif. */
function ProjectCover({ title }: { title: string }) {
  const initials = title
    .replace(/[^A-Za-z0-9 ]/g, ' ')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('')

  return (
    <div
      className="absolute inset-0 flex items-center justify-center bg-secondary transition-transform duration-700 group-hover:scale-[1.04]"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,var(--color-primary)/0.18,transparent)]" />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(var(--color-foreground) 1px, transparent 1px), linear-gradient(90deg, var(--color-foreground) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <span className="relative font-heading text-5xl font-semibold tracking-tight text-primary/35 select-none">
        {initials}
      </span>
    </div>
  )
}

export function Projects() {
  const reduce = useReducedMotion()

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-24 md:py-36">
      <SectionHeading
        eyebrow="Featured Work"
        title="Projects with purpose"
        description="Selected work across deep learning research, medical imaging, and production AI systems — each built end-to-end, from data to deployment."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <motion.article
            key={project.title}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40 }}
            whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: (i % 2) * 0.12, ease: [0.21, 0.47, 0.32, 0.98] }}
            whileHover={reduce ? undefined : { y: -6 }}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-500 hover:border-primary/25"
          >
            <div className="relative aspect-[16/9] overflow-hidden">
              {project.image ? (
                <Image
                  src={asset(project.image)}
                  alt={`Preview of ${project.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              ) : (
                <ProjectCover title={project.title} />
              )}
              <div
                className="absolute inset-0 bg-[linear-gradient(to_top,var(--card)_0%,transparent_50%)]"
                aria-hidden="true"
              />
              {project.status && (
                <span className="absolute top-4 right-4 rounded-full border border-primary/25 bg-background/80 px-3 py-1 font-mono text-[0.7rem] tracking-wider text-primary backdrop-blur">
                  {project.status}
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col gap-4 p-6">
              <h3 className="text-lg font-semibold tracking-tight md:text-xl">{project.title}</h3>
              <p className="leading-relaxed text-pretty text-muted-foreground">{project.description}</p>

              <p className="font-mono text-xs tracking-wide text-primary">{project.metrics}</p>

              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              {(project.github || project.demo) && (
                <div className="mt-auto flex items-center gap-2 pt-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({
                        variant: 'outline',
                        size: 'sm',
                        className: 'rounded-full bg-transparent',
                      })}
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({ variant: 'ghost', size: 'sm', className: 'rounded-full' })}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
