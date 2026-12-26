import { useEffect, useRef, useState } from 'react'
import Contact from './components/Contact.jsx'
import Experience from './components/Experience.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import NavPill from './components/NavPill.jsx'
import Projects from './components/Projects.jsx'
import Publications from './components/Publications.jsx'

const SECTION_IDS = ['home', 'experience', 'publications', 'projects', 'contact']

function App() {
  const [active, setActive] = useState('home')
  // True while a nav click is scrolling the page to its section. The sections
  // passing mid-screen on the way must not each grab the nav highlight.
  const travelling = useRef(false)
  const endTravel = useRef(null)

  // Keep the nav in step with whichever section is crossing mid-screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (travelling.current) return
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
    travelling.current = true
    endTravel.current?.()

    // The trip is over once the page has stopped scrolling for a moment.
    let timer
    const settle = () => {
      clearTimeout(timer)
      timer = setTimeout(finish, 160)
    }
    const finish = () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', settle)
      travelling.current = false
      endTravel.current = null
    }
    endTravel.current = finish
    window.addEventListener('scroll', settle, { passive: true })
    timer = setTimeout(finish, 400)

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
