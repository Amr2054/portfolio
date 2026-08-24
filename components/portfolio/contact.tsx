'use client'

import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { GithubIcon, LinkedinIcon } from './brand-icons'
import { Button } from '@/components/ui/button'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'amrahmedgohar205@gmail.com',
    href: 'mailto:amrahmedgohar205@gmail.com',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'in/amrahmed205',
    href: 'https://www.linkedin.com/in/amrahmed205',
  },
  { icon: GithubIcon, label: 'GitHub', value: '@Amr2054', href: 'https://github.com/Amr2054' },
  { icon: Phone, label: 'Phone', value: '+20 155 236 6372', href: 'tel:+201552366372' },
  { icon: MapPin, label: 'Location', value: 'Cairo, Egypt', href: null },
]

export function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-24 md:py-36">
      <SectionHeading
        eyebrow="Get in Touch"
        title="Let’s build something intelligent"
        description="Whether it’s a role, a research collaboration, or just an idea worth discussing — my inbox is open."
      />

      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <ul className="flex flex-col gap-3">
            {contactLinks.map((link) => {
              const content = (
                <>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <link.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs tracking-wider text-muted-foreground uppercase">{link.label}</span>
                    <span className="text-sm font-medium text-foreground">{link.value}</span>
                  </span>
                </>
              )
              return (
                <li key={link.label}>
                  {link.href ? (
                    <a
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-colors duration-300 hover:border-primary/25"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4">{content}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 rounded-2xl border border-primary/25 bg-primary/5 p-10 text-center">
              <Send className="h-6 w-6 text-primary" aria-hidden="true" />
              <p className="font-semibold">Message sent</p>
              <p className="text-sm text-muted-foreground">Thanks for reaching out — I&apos;ll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    className="rounded-xl border border-input bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none"
                    placeholder="Your name"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="rounded-xl border border-input bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="resize-none rounded-xl border border-input bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>
              <Button type="submit" size="lg" className="w-fit rounded-full">
                <Send className="h-4 w-4" />
                Send Message
              </Button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
