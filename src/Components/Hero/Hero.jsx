import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import './Hero.css'
import profile_img1 from '../../assets/profile_img1.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import myResumePDF from '../../assets/JeliyanCV.pdf'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

// Types out text character by character
const useTypewriter = (text, speed = 52, startDelay = 500) => {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let interval = null
    const startTimer = setTimeout(() => {
      let i = 0
      interval = setInterval(() => {
        i++
        setDisplayed(text.slice(0, i))
        if (i >= text.length) {
          clearInterval(interval)
          interval = null
          setTimeout(() => setDone(true), 900)
        }
      }, speed)
    }, startDelay)

    return () => {
      clearTimeout(startTimer)
      if (interval) clearInterval(interval)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return { displayed, done }
}

// Magnetic pull effect — inner element moves toward cursor
const MagneticButton = ({ children }) => {
  const ref = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * 0.28
    const y = (e.clientY - rect.top - rect.height / 2) * 0.28
    el.style.transform = `translate(${x}px, ${y}px)`
  }

  const onLeave = () => {
    ref.current.style.transform = 'translate(0, 0)'
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ transition: 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)', display: 'inline-flex' }}
    >
      {children}
    </div>
  )
}

const Hero = () => {
  const { displayed, done } = useTypewriter('I am Jeliyan Reang,', 52, 500)

  return (
    <div id='home' className='hero'>

      {/* ── "Available" badge ── */}
      <motion.div
        className="hero-badge"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <span className="badge-dot" />
        Available for hire
      </motion.div>

      {/* ── Profile with orbital rings ── */}
      <motion.div
        className="hero-img-wrapper"
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Rings */}
        <div className="ring ring-1" />
        <div className="ring ring-2" />
        <div className="ring ring-3" />
        {/* Core glow */}
        <div className="hero-glow" />
        <img src={profile_img1} alt="Jeliyan Reang" className='profile-img' />
      </motion.div>

      {/* ── Heading ── */}
      <motion.h1 {...fadeUp(0.45)}>
        <span>
          {displayed}
          <span className={`tw-cursor${done ? ' tw-done' : ''}`}>|</span>
        </span>
        {' '}a developer passionate about building
        end-to-end web solutions and intelligent applications.
      </motion.h1>

      {/* ── Sub-heading ── */}
      <motion.p {...fadeUp(0.6)}>
        Aspiring developer passionate about creating modern web solutions and
        contributing to the tech world.
      </motion.p>

      {/* ── CTAs ── */}
      <motion.div className="hero-action" {...fadeUp(0.75)}>
        <MagneticButton>
          <div className="hero-connect">
            <AnchorLink className='anchor-link' offset={50} href='#contact'>
              Connect with me
            </AnchorLink>
          </div>
        </MagneticButton>
        <MagneticButton>
          <a href={myResumePDF} target="_blank" rel="noopener noreferrer" className="hero-resume">
            My resume
          </a>
        </MagneticButton>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        <div className="scroll-dot" />
        <span>Scroll down</span>
      </motion.div>
    </div>
  )
}

export default Hero
