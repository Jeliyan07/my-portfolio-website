import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import './About.css'
import profile_img1 from '../../assets/about_profile1.svg'

// Counts from 0 to target when scrolled into view
const useCounter = (target, duration = 1500) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = 0
    const steps = Math.ceil(duration / 16)
    const increment = target / steps
    const interval = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(interval)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(interval)
  }, [inView, target, duration])

  return { count, ref }
}

const skills = [
  { label: 'HTML & CSS',  width: '50%' },
  { label: 'React JS',    width: '70%' },
  { label: 'JavaScript',  width: '60%' },
  { label: 'Next JS',     width: '50%' },
]

const SkillBar = ({ label, width, index }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      className="about-skill"
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1 }}
    >
      <p>{label}</p>
      <div className="skill-track">
        <motion.div
          className="skill-fill"
          initial={{ width: 0 }}
          animate={inView ? { width } : {}}
          transition={{ duration: 1.1, delay: index * 0.1 + 0.25, ease: 'easeOut' }}
        />
      </div>
      <span className="skill-pct">{width}</span>
    </motion.div>
  )
}

const ProjectsCounter = () => {
  const { count, ref } = useCounter(10, 1400)
  return (
    <motion.div
      ref={ref}
      className="about-achievement"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.08 }}
    >
      <h1>{count}+</h1>
      <p>PROJECTS COMPLETED</p>
    </motion.div>
  )
}

const About = () => {
  return (
    <div id='about' className='about'>
      <motion.div
        className="title-box"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <span className="title-tag">Who I am</span>
        <h1>About me</h1>
      </motion.div>

      <div className="about-sections">
        <motion.div
          className="about-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <div className="about-img-wrapper">
            <div className="about-img-glow" />
            <img src={profile_img1} alt="profile" />
          </div>
        </motion.div>

        <motion.div
          className="about-right"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <div className="about-para">
            <p>
              An emerging developer energized by building intuitive web solutions
              and exploring the frontier of intelligent applications. A dedicated
              problem-solver committed to technical excellence and creating
              software with purpose.
            </p>
            <p>
              Fueled by a passion for front-end craft and artificial intelligence,
              I am committed to technical excellence and purposeful design — eager
              to join an innovative team where I can contribute to the next
              generation of intelligent software.
            </p>
          </div>
          <div className="about-skills">
            {skills.map((s, i) => (
              <SkillBar key={s.label} {...s} index={i} />
            ))}
          </div>
        </motion.div>
      </div>

      <div className="about-achievements">
        <motion.div
          className="about-achievement"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.08 }}
        >
          <h1>OPEN TO WORK</h1>
        </motion.div>
        <ProjectsCounter />
      </div>
    </div>
  )
}

export default About
