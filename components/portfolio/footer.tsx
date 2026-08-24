'use client'

import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './brand-icons'

const socials = [
  { icon: GithubIcon, label: 'GitHub', href: 'https://github.com/Amr2054' },
  { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://www.linkedin.com/in/amrahmed205' },
  { icon: Mail, label: 'Email', href: 'mailto:amrahmedgohar205@gmail.com' },
]

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-12 text-center">
        <div className="flex items-center gap-3">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith('http') ? '_blank' : undefined}
              rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={social.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-300 hover:border-primary/25 hover:text-primary"
            >
              <social.icon className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
        </div>
        <p className="max-w-md text-sm leading-relaxed text-pretty text-muted-foreground italic">
          &ldquo;The best way to predict the future is to build it.&rdquo;
        </p>
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Amr Ahmed. Crafted with intention.
        </p>
      </div>
    </footer>
  )
}
