import React, { useEffect, useState } from 'react'
import Lenis from 'lenis'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Traits from './components/Traits'
import Testimonials from './components/Testimonials'
import Certifications from './components/Certifications'
import NowPage from './components/NowPage'
import Contact from './components/Contact'
import CustomCursor from './components/CustomCursor'
import ThemeToggle from './components/ThemeToggle'

export default function App() {
  const [isDark, setIsDark] = useState(true)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    // Initialize Lenis smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Easter egg: Konami code for hidden message
  useEffect(() => {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']
    let konamiIndex = 0

    const handleKeyDown = (e) => {
      const key = e.key
      if (key === konamiCode[konamiIndex]) {
        konamiIndex++
        if (konamiIndex === konamiCode.length) {
          document.body.classList.add('easter-egg-active')
          setTimeout(() => {
            alert('🎯 Breaking complex problems into simple, practical solutions. - Your Analyst, Usha')
            document.body.classList.remove('easter-egg-active')
            konamiIndex = 0
          }, 500)
        }
      } else {
        konamiIndex = 0
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>
      <CustomCursor mousePos={mousePos} isDark={isDark} />
      <ThemeToggle isDark={isDark} setIsDark={setIsDark} />
      
      <Hero isDark={isDark} />
      <About isDark={isDark} />
      <Skills isDark={isDark} />
      <Projects isDark={isDark} />
      <Experience isDark={isDark} />
      <Traits isDark={isDark} />
      <Testimonials isDark={isDark} />
      <Certifications isDark={isDark} />
      <NowPage isDark={isDark} />
      <Contact isDark={isDark} />
    </div>
  )
}
