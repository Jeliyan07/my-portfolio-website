import { motion } from 'framer-motion'
import './Hero.css'
import profile_img1 from '../../assets/profile_img1.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import myResumePDF from '../../assets/JeliyanCV.pdf'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

const Hero = () => {
  return (
    <div id='home' className='hero'>
      {/* Profile with 3D glow */}
      <motion.div
        className="hero-img-wrapper"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="hero-glow" />
        <img src={profile_img1} alt="Jeliyan Reang" className='profile-img' />
      </motion.div>

      <motion.h1 {...fadeUp(0.2)}>
        <span>I am Jeliyan Reang,</span> a developer passionate about building
        end-to-end web solutions and intelligent applications.
      </motion.h1>

      <motion.p {...fadeUp(0.4)}>
        Aspiring developer passionate about creating modern web solutions and
        contributing to the tech world.
      </motion.p>

      <motion.div className="hero-action" {...fadeUp(0.6)}>
        <div className="hero-connect">
          <AnchorLink className='anchor-link' offset={50} href='#contact'>
            Connect with me
          </AnchorLink>
        </div>
        <a href={myResumePDF} target="_blank" rel="noopener noreferrer" className="hero-resume">
          My resume
        </a>
      </motion.div>
    </div>
  )
}

export default Hero
