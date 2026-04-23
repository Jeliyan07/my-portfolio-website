import { useRef } from 'react'
import { motion } from 'framer-motion'
import './MyWork.css'
import mywork_data from '../../assets/mywork_data'
import arrow_icon from '../../assets/arrow_icon.svg'

const WorkCard = ({ work, index }) => {
  const ref = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    const rect = el.getBoundingClientRect()
    const rotX = ((e.clientY - rect.top  - rect.height / 2) / rect.height) * -8
    const rotY = ((e.clientX - rect.left - rect.width  / 2) / rect.width)  *  8
    el.style.transform =
      `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.05,1.05,1.05)`
  }
  const onLeave = () => {
    ref.current.style.transform =
      'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'
  }

  return (
    <motion.div
      ref={ref}
      className="work-card"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      viewport={{ once: true }}
      style={{ transition: 'transform 0.12s ease', transformStyle: 'preserve-3d' }}
    >
      <img src={work.w_img} alt={work.w_name} />
      <div className="work-overlay">
        <span className="work-tag">Web Design</span>
        <p>{work.w_name}</p>
      </div>
    </motion.div>
  )
}

const MyWork = () => {
  return (
    <div id='work' className='mywork'>
      <motion.div
        className="title-box"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <span className="title-tag">My portfolio</span>
        <h1>Latest work</h1>
      </motion.div>

      <div className="mywork-container">
        {mywork_data.map((work, index) => (
          <WorkCard key={index} work={work} index={index} />
        ))}
      </div>

      <motion.div
        className="mywork-showmore"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.05 }}
      >
        <p>Show More</p>
        <img src={arrow_icon} alt="" />
      </motion.div>
    </div>
  )
}

export default MyWork
