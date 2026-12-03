'use client'

import Image from 'next/image'
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Download, FileText, Mail, MapPin, Send } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { asset } from '@/lib/asset'
import { academicHighlights, certificates, coursework, professionalExperience, profile, projects, publications, researchExperience, researchInterests, skillCategories } from '@/lib/portfolio-data'
import { GithubIcon, LinkedinIcon } from './brand-icons'
import { Architecture } from './architecture'
import { files } from './files'

type Navigate = (id: string) => void

export function FileLink({ id, onNavigate, children, className = '' }: { id: string; onNavigate: Navigate; children: ReactNode; className?: string }) {
  return <a href={`#${id}`} className={className} onClick={event => {
    if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault()
      onNavigate(id)
    }
  }}>{children}</a>
}

function Heading({ title, description }: { title: string; description?: string }) {
  return <header className="view-heading"><h1>{title}</h1>{description && <p className="view-description">{description}</p>}</header>
}

function Tags({ items }: { items: string[] }) {
  return <ul className="tech-tags">{items.map(item => <li key={item}>{item}</li>)}</ul>
}


function Readme({ navigate }: { navigate: Navigate }) {
  return <section className="readme-overview" aria-labelledby="readme-title">
    <h1 id="readme-title" className="readme-page-title">README</h1>
    <div className="readme-profile-content">
      <div className="readme-identity">
        <Image className="readme-photo" src={asset('/images/portrait.png')} alt="Portrait of Amr Ahmed" width={360} height={480} priority sizes="(max-width: 540px) 160px, 240px" />
        <div className="readme-introduction">
          <span className="availability"><i />Open to opportunities</span>
          <h2>Amr Ahmed<span>.</span></h2>
          <p className="readme-student">I’m a Systems &amp; Biomedical Engineering student at Cairo University.</p>
          <p className="readme-focus">AI Engineer focused on computer vision, LLM systems, and medical imaging.</p>
          <span className="readme-location"><MapPin size={14} aria-hidden="true" />{profile.location}</span>
        </div>
      </div>
      <nav className="readme-direct-links" aria-label="CV and social links">
        <a className="readme-cv" href={asset('/Amr_Ahmed_CV.pdf')} download="Amr_Ahmed_CV.pdf" aria-label="Download professional CV"><Download size={17} aria-hidden="true" /><span>Professional CV</span><ArrowUpRight size={14} aria-hidden="true" /></a>
        <a className="readme-cv" href={asset('/Amr_Ahmed_CV_academic.pdf')} download="Amr_Ahmed_CV_academic.pdf" aria-label="Download academic CV"><Download size={17} aria-hidden="true" /><span>Academic CV</span><ArrowUpRight size={14} aria-hidden="true" /></a>
        <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`} target="_blank" rel="noopener noreferrer"><Mail size={17} aria-hidden="true" /><span>Gmail</span><ArrowUpRight size={14} aria-hidden="true" /></a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinIcon className="button-icon" /><span>LinkedIn</span><ArrowUpRight size={14} aria-hidden="true" /></a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer"><GithubIcon className="button-icon" /><span>GitHub</span><ArrowUpRight size={14} aria-hidden="true" /></a>
      </nav>
    </div>
    <nav className="readme-shortcuts" aria-label="Explore all sections">
      {files.filter(file => file.id !== 'readme' && (!file.folder || file.id === 'projects')).map(file => (
        <FileLink key={file.id} id={file.id} onNavigate={navigate}>{file.id === 'projects' ? 'Projects' : file.label}<ArrowUpRight size={12} aria-hidden="true" /></FileLink>
      ))}
    </nav>
  </section>
}

function Projects({ navigate }: { navigate: Navigate }) {
  return <><Heading title="Projects" description="Selected work across deep learning research, medical imaging, and production AI systems — each built end-to-end, from data to deployment." /><div className="project-index">{projects.map((p,i) => <FileLink key={p.id} id={p.id} onNavigate={navigate} className="project-index-item"><span className="project-number">0{i+1}</span><div><div className="project-kicker"><span>{p.category}</span>{p.status && <span className="ongoing"><i />{p.status}</span>}</div><h2>{p.title}</h2><p>{p.description}</p><div className="index-metric">{p.metrics}</div><Tags items={p.stack} /></div><ArrowUpRight className="index-arrow" size={21} /></FileLink>)}</div></>
}

function ProjectView({ id, navigate }: { id: string; navigate: Navigate }) {
  const index = projects.findIndex(p => p.id === id)
  const p = projects[index]
  return <article className="project-view"><Heading title={p.title} description={p.description} /><div className="project-metric">{p.metrics}</div>{id === 'volleyball' && <div className="project-diagram"><Architecture /></div>}<section className="project-toolkit"><h2 className="section-code-heading"><span>→</span> toolkit</h2><Tags items={p.stack} /></section><div className="action-row">{p.github && <a className="button-primary" href={p.github} target="_blank" rel="noopener noreferrer"><GithubIcon className="button-icon" />Explore on GitHub<ArrowUpRight size={15} /></a>}<FileLink id="contact" onNavigate={navigate} className="button-secondary">Discuss this project <ArrowUpRight size={15} /></FileLink></div><nav className="project-pagination" aria-label="Project navigation"><FileLink id={index === 0 ? 'projects' : projects[index-1].id} onNavigate={navigate}><ArrowLeft size={14} />{index === 0 ? 'All projects' : 'Previous project'}</FileLink><FileLink id={index === projects.length-1 ? 'projects' : projects[index+1].id} onNavigate={navigate}>{index === projects.length-1 ? 'All projects' : 'Next project'}<ArrowRight size={14} /></FileLink></nav></article>
}


function ProfessionalExperience() {
  return <>
    <Heading title="Professional Experience" description="Internships and applied training — each step added a new dimension to how I build." />
    <ol className="experience-timeline">
      {professionalExperience.map(exp => (
        <li key={exp.role} className="timeline-entry">
          <div className="timeline-logo">
            <Image src={asset(exp.logo)} alt={`${exp.org} logo`} width={64} height={64} />
          </div>
          <div className="timeline-content">
            <div className="timeline-meta"><span>{exp.period}</span><span>{exp.type}</span></div>
            <p className="timeline-company">{exp.org}</p>
            <h2>{exp.role}</h2>
            <p className="experience-description">{exp.description}</p>
          </div>
        </li>
      ))}
    </ol>
  </>
}

function ResearchExperience({ navigate }: { navigate: Navigate }) {
  return <><Heading title="Research Experience" /><div className="research-experience-list">{researchExperience.map(exp => <article className="research-entry" key={exp.title}><div className="research-entry-top"><span className="eyebrow">{exp.role}</span><span className="ongoing"><i />{exp.period}</span></div><h2>{exp.title}</h2><p className="research-collaborators">{exp.collaborators}</p><p>{exp.description}</p><Tags items={projects.find(p=>p.id===exp.projectId)?.stack ?? []} /><FileLink id={exp.projectId} onNavigate={navigate} className="text-link">Explore the research project <ArrowUpRight size={15} /></FileLink></article>)}</div><div className="related-section"><FileLink id="publications" onNavigate={navigate} className="text-link">Publications <ArrowRight size={15} /></FileLink></div><ResearchInterests /></>
}

function Publications({ navigate }: { navigate: Navigate }) {
  return <><Heading title="Publications" />{publications.length ? <div className="publication-list">{publications.map(p => <article className="publication" key={p.title}><div className="publication-meta"><span>{p.year}</span><span>{p.status}</span></div><h2>{p.title}</h2><p>{p.authors}</p><p className="publication-venue">{p.venue}</p>{p.abstract && <p>{p.abstract}</p>}{p.url && <a href={p.url} className="text-link" target="_blank" rel="noopener noreferrer">Read paper <ArrowUpRight size={15} /></a>}</article>)}</div> : <div className="publications-empty"><BookOpen size={30} strokeWidth={1.2} aria-hidden="true" /><h2>No publications listed yet.</h2><p>Explore my current research collaboration and research-focused projects.</p><div className="action-row"><FileLink id="research-experience" onNavigate={navigate} className="button-primary">Research experience <ArrowUpRight size={15} /></FileLink><FileLink id="projects" onNavigate={navigate} className="button-secondary">View Projects <ArrowRight size={15} /></FileLink></div></div>}</>
}

function Skills() {
  return <><Heading title="Skills" description="The tools I reach for daily — from research-grade training loops to deployed inference services." /><div className="skills-list">{skillCategories.map((category,i) => <section className="skill-row" key={category.title}><span className="entry-number">{String(i+1).padStart(2,'0')}</span><h2>{category.title}</h2><Tags items={category.skills} /></section>)}</div></>
}

function Education() {
  return <><Heading title="Education" description="An engineering education built on mathematics, medicine, and computer science — with a focus on deep learning, computer vision, and biomedical systems." /><section className="education-degree"><div className="education-date">Expected May 2027</div><h2>B.Sc. Systems and Biomedical Engineering</h2><p>Cairo University — Faculty of Engineering · Giza, Egypt</p><div className="academic-highlights"><h3 className="section-code-heading">Academic Highlights</h3>{academicHighlights.map(text => <p key={text}>{text}</p>)}</div></section><section className="coursework"><h2 className="section-code-heading"><span>→</span> Relevant Coursework</h2><Tags items={coursework} /></section></>
}

function ResearchInterests() {
  return <><header className="research-interests-heading"><h2>Research interests</h2><p>These are the frontiers I’m working toward — the goals that guide what I learn and build today.</p></header><div className="interest-list">{researchInterests.map((interest,i) => <section className="interest-row" key={interest.title}><span className="entry-number">0{i+1}</span><div><h3>{interest.title}</h3><p>{interest.text}</p></div></section>)}</div></>
}

function Certificates() {
  return <><Heading title="Certificates" description="Formal milestones along a self-driven learning path." /><div className="certificate-list">{certificates.map(cert => <article className="certificate" key={cert.title}><span className="certificate-year">{cert.year}</span><div><h2>{cert.title}</h2><p>{cert.issuer}</p></div><FileText size={22} strokeWidth={1.3} aria-hidden="true" /></article>)}</div></>
}


export function Contact() {
  const [draftHref, setDraftHref] = useState<string | null>(null)
  const [draft, setDraft] = useState({ name: '', email: '', message: '' })
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = draft.name.trim(), email = draft.email.trim(), message = draft.message.trim()
    if (!name || !email || !message) return
    const subject = `Portfolio enquiry from ${name}`
    const body = `${message}\n\n—\n${name}\n${email}`
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setDraftHref(href)
    window.location.href = href
  }
  const links = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'LinkedIn', value: 'in/amrahmed205', href: profile.linkedin },
    { label: 'GitHub', value: '@Amr2054', href: profile.github },
    { label: 'Phone', value: profile.phone, href: profile.phoneHref },
  ]
  return <><Heading title="Contact" description="Whether it’s a role, a research collaboration, or just an idea worth discussing — my inbox is open." /><div className="contact-layout"><div><ul className="contact-links">{links.map(link => <li key={link.label}><a href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}><span>{link.label}</span><strong>{link.value}</strong><ArrowUpRight size={15} /></a></li>)}<li className="contact-location"><span>Location</span><strong>{profile.location}</strong></li></ul></div><div className="contact-compose"><div className="compose-heading"><span className="section-code-heading">New message</span><span className="mono">MAIL</span></div>{draftHref ? <div className="mail-notice" role="status"><Send size={23} /><h2>Your email app should be opening</h2><p>Your message is waiting as a draft — hit send there and it reaches me.</p><p>Nothing opened? <a href={draftHref}>Try again</a> or write to <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p><button className="button-secondary" type="button" onClick={()=>setDraftHref(null)}>Edit message <ArrowLeft size={14} /></button></div> : <form onSubmit={handleSubmit}><div className="form-row"><label htmlFor="contact-name">Name<input id="contact-name" name="name" required autoComplete="name" value={draft.name} onChange={event=>setDraft({...draft,name:event.target.value})} placeholder="Your name" /></label><label htmlFor="contact-email">Email<input id="contact-email" name="email" type="email" required autoComplete="email" value={draft.email} onChange={event=>setDraft({...draft,email:event.target.value})} placeholder="you@example.com" /></label></div><label htmlFor="contact-message">Message<textarea id="contact-message" name="message" required rows={6} maxLength={1200} value={draft.message} onChange={event=>setDraft({...draft,message:event.target.value})} placeholder="Tell me about your project or opportunity..." /></label><p className="form-note">Opens a draft in your email app.</p><button className="button-primary" type="submit">Send Message <Send size={14} /></button></form>}</div></div></>
}

export function WorkspaceView({ id, navigate }: { id: string; navigate: Navigate }) {
  if (projects.some(project => project.id === id)) return <ProjectView id={id} navigate={navigate} />
  switch (id) {
    case 'projects': return <Projects navigate={navigate} />
    case 'research-experience': return <ResearchExperience navigate={navigate} />
    case 'professional-experience': return <ProfessionalExperience />
    case 'publications': return <Publications navigate={navigate} />
    case 'skills': return <Skills />
    case 'education': return <Education />
    case 'certificates': return <Certificates />
    default: return <Readme navigate={navigate} />
  }
}
