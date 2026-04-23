import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img1 from '../../assets/about_profile1.svg'

const skills = [
  { label: 'HTML & CSS',  width: '50%' },
  { label: 'React JS',    width: '70%' },
  { label: 'JavaScript',  width: '60%' },
  { label: 'Next JS',     width: '50%' },
]

const SkillBar = ({ label, width, index }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      className="about-skill"
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12 }}
    >
      <p>{label}</p>
      <div className="skill-track">
        <motion.div
          className="skill-fill"
          initial={{ width: 0 }}
          animate={inView ? { width } : {}}
          transition={{ duration: 1, delay: index * 0.12 + 0.2, ease: 'easeOut' }}
        />
      </div>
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
        <h1>About me</h1>
        <img src={theme_pattern} alt="" />
      </motion.div>

      <div className="about-sections">
        <motion.div
          className="about-left"
          initial={{ opacity: 0, x: -50, rotateY: -15 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <div className="about-img-wrapper">
            <div className="about-img-glow" />
            <img src={profile_img1} alt="" />
          </div>
        </motion.div>

        <motion.div
          className="about-right"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <div className="about-para">
            <p>
              An emerging developer energized by building intuitive web solutions
              and exploring the frontier of intelligent applications. I am a
              dedicated problem-solver committed to technical excellence and
              creating software with purpose.
            </p>
            <p>
              Fueled by a passion for front-end craft and artificial intelligence,
              I am committed to technical excellence and purposeful design. I am
              looking to join an innovative team where I can contribute to building
              the next generation of intelligent software.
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
          whileHover={{ scale: 1.1 }}
        >
          <h1>OPEN TO WORK</h1>
        </motion.div>
        <hr />
        <motion.div
          className="about-achievement"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.1 }}
        >
          <h1>10+</h1>
          <p>PROJECTS COMPLETED</p>
        </motion.div>
        <hr />
      </div>
    </div>
  )
}

export default About
