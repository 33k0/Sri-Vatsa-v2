import { useEffect, useState } from 'react'
import Contact from './components/Contact.jsx'
import Experience from './components/Experience.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import NavPill from './components/NavPill.jsx'
import Projects from './components/Projects.jsx'
import Publications from './components/Publications.jsx'

// Nav items that have a section on the page. The rest only highlight for now.
const SECTION_IDS = ['home', 'experience', 'publications', 'projects', 'contact']

function App() {
  const [active, setActive] = useState('home')

  // Keep the nav in step with whichever section is crossing mid-screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  const goTo = (id) => {
    setActive(id)
    document.getElementById(id)?.scrollIntoView()
  }

  return (
    <>
      <NavPill active={active} onChange={goTo} />
      <main>
        <Hero />
        <Experience />
        <Publications />
        <Projects />
        <Contact />
      </main>
      <Footer onNavigate={goTo} />
    </>
  )
}

export default App
