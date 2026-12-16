import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Education from './components/Education'
import Research from './components/Research'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CursorRing from './components/CursorRing'

export default function App() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-cyan focus:px-4 focus:py-2 focus:text-cyan-ink">
        Skip to projects
      </a>
      <CursorRing />
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Research />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
