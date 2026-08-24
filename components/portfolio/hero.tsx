'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, Download, FolderOpen, Mail } from 'lucide-react'
import Image from 'next/image'
import { asset } from '@/lib/asset'
import { useRef } from 'react'
import { Button, buttonVariants } from "@/components/ui/button"

const roles = ['AI Engineer', 'Computer Vision & LLM Systems', 'Systems & Biomedical Engineering @ Cairo University']

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const bgY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60])

  return (
    <section id="hero" ref={ref} className="relative flex min-h-svh items-center overflow-hidden">
      {/* Evolving background */}
      <motion.div className="absolute inset-0" style={{ y: bgY }} aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,oklch(0.82_0.15_210/0.12),transparent)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_60%,var(--background))]" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(oklch(0.97 0.005 260) 1px, transparent 1px), linear-gradient(90deg, oklch(0.97 0.005 260) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
        {/* Floating particles */}
        {!reduce &&
          [...Array(14)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-1 w-1 rounded-full bg-primary/40"
              style={{
                left: `${(i * 137.5) % 100}%`,
                top: `${(i * 61.8 + 10) % 90}%`,
              }}
              animate={{ y: [0, -24, 0], opacity: [0.15, 0.5, 0.15] }}
              transition={{
                duration: 6 + (i % 5),
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.4,
                ease: 'easeInOut',
              }}
            />
          ))}
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pt-28 pb-20 md:grid-cols-[1.2fr_0.8fr] md:gap-16"
      >
        <div className="flex flex-col items-start gap-8">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium tracking-widest text-primary uppercase"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            Open to opportunities
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-4xl leading-[1.1] font-semibold tracking-tight text-balance md:text-6xl lg:text-7xl"
          >
            Amr{' '}
            <span className="text-primary">Ahmed</span>.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground md:text-base"
          >
            {roles.map((role, i) => (
              <span key={role} className="flex items-center gap-3">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-primary/60" aria-hidden="true" />}
                {role}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-wrap items-center gap-3"
          >
            <a 
              href="#projects" 
              className={buttonVariants({ size: "lg", className: "rounded-full flex items-center gap-2" })}
            >
              <FolderOpen className="h-4 w-4" />
              View Projects
            </a>
            
            <a 
              href="#resume" 
              className={buttonVariants({ size: "lg",variant: "outline", className: "rounded-full bg-transparent flex items-center gap-2" })}
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>

            <a 
              href="#contact" 
              className={buttonVariants({ size: "lg",variant: "ghost", className: "rounded-full flex items-center gap-2" })}
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>

          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative mx-auto hidden w-full max-w-sm md:block"
        >
          <div className="absolute -inset-6 rounded-3xl bg-primary/10 blur-3xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-3xl border border-border">
            <Image
              src={asset("/images/portrait.png")}
              alt="Portrait of Amr Ahmed"
              width={480}
              height={600}
              priority
              className="h-auto w-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--background)_0%,transparent_40%)]" aria-hidden="true" />
          </div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Scroll to About section"
      >
        <motion.span
          animate={reduce ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
          className="block"
        >
          <ArrowDown className="h-5 w-5" />
        </motion.span>
      </motion.a>
    </section>
  )
}
