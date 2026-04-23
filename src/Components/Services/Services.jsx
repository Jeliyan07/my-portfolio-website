import { useRef } from 'react'
import { motion } from 'framer-motion'
import './Services.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import Services_Data from '../../assets/services_data'
import arrow_icon from '../../assets/arrow_icon.svg'

/* 3-D tilt card on mouse move */
const TiltCard = ({ children, className, delay }) => {
  const ref = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const rotX = ((y - cy) / cy) * -10
    const rotY = ((x - cx) / cx) * 10
    el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.04,1.04,1.04)`
  }

  const onLeave = () => {
    ref.current.style.transform =
      'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      style={{ transition: 'transform 0.12s ease, box-shadow 0.3s', transformStyle: 'preserve-3d' }}
    >
      {children}
    </motion.div>
  )
}

const Services = () => {
  return (
    <div id='services' className='services'>
      <motion.div
        className="title-box"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h1>Skills</h1>
        <img src={theme_pattern} alt="" />
      </motion.div>

      <div className="services-container">
        {Services_Data.map((service, index) => (
          <TiltCard key={index} className="services-format" delay={index * 0.08}>
            <h3>{service.s_no}</h3>
            <h2>{service.s_name}</h2>
            <p>{service.s_desc}</p>
            <div className="services-readmore">
              <p>Read More</p>
              <img src={arrow_icon} alt="" />
            </div>
          </TiltCard>
        ))}
      </div>
    </div>
  )
}

export default Services
