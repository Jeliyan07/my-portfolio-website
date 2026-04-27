import { useEffect, useRef } from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import About from './Components/About/About'
import Services from './Components/Services/Services'
import MyWork from './Components/MyWork/MyWork'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import Particles from './Components/Particles/Particles'

// Smooth cursor spotlight that lerps toward the mouse position
const CursorGlow = () => {
  const glowRef = useRef(null)
  const mouse = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const pos = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const rafRef = useRef(null)

  useEffect(() => {
    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }
    }
    const lerp = (a, b, t) => a + (b - a) * t
    const tick = () => {
      pos.current.x = lerp(pos.current.x, mouse.current.x, 0.07)
      pos.current.y = lerp(pos.current.y, mouse.current.y, 0.07)
      if (glowRef.current) {
        glowRef.current.style.left = `${pos.current.x}px`
        glowRef.current.style.top = `${pos.current.y}px`
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    window.addEventListener('mousemove', onMove)
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return <div ref={glowRef} className="cursor-glow" />
}

const App = () => {
  return (
    <div style={{ position: 'relative' }}>
      {/* Mouse spotlight */}
      <CursorGlow />

      {/* Ambient orbs */}
      <div className="bg-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
      </div>

      {/* Canvas particle network */}
      <Particles />

      <Navbar />
      <Hero />
      <div className="section-divider" />
      <About />
      <div className="section-divider" />
      <Services />
      <div className="section-divider" />
      <MyWork />
      <div className="section-divider" />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
