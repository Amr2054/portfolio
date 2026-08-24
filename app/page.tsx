import { About } from '@/components/portfolio/about'
import { Certificates } from '@/components/portfolio/certificates'
import { Contact } from '@/components/portfolio/contact'
import { Education } from '@/components/portfolio/education'
import { Experience } from '@/components/portfolio/experience'
import { Footer } from '@/components/portfolio/footer'
import { Hero } from '@/components/portfolio/hero'
import { Navbar } from '@/components/portfolio/navbar'
import { Projects } from '@/components/portfolio/projects'
import { Research } from '@/components/portfolio/research'
import { Resume } from '@/components/portfolio/resume'
import { Skills } from '@/components/portfolio/skills'
import { SmoothScroll } from '@/components/portfolio/smooth-scroll'

export default function Page() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Research />
        <Certificates />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
