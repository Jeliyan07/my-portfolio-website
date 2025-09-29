import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img1 from '../../assets/about_profile1.svg'


const About = () => {
  return (
    <div id='about' className='about'>
      <div className="title-box">
        <h1>About me</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="about-sections">
        <div className="about-left">
            <img src={profile_img1} alt="" />
        </div>
        <div className="about-right">
            <div className="about-para">
                <p>An emerging developer energized by building intuitive web solutions and exploring the frontier of intelligent applications. I am a dedicated problem-solver committed to technical excellence and creating software with purpose. I am now seeking to apply my skills to a challenging role where I can contribute, learn, and grow.</p>
                <p>Fueled by a passion for front-end craft and artificial intelligence, I am committed to technical excellence and purposeful design. I am now looking to join an innovative team where I can contribute to building the next generation of intelligent software.</p>
            </div>
            <div className="about-skills">
                <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"50%"}} /></div>
                <div className="about-skill"><p>React JS</p><hr style={{width:"70%"}} /></div>
                <div className="about-skill"><p>JavaScript</p><hr style={{width:"60%"}} /></div>
                <div className="about-skill"><p>Next JS</p><hr style={{width:"50%"}} /></div>
            </div>
        </div>
      </div>
      <div className="about-achievements">
        <div className="about-achievement">
            <h1>OPEN TO WORK</h1>
        </div>
        <hr />
        <div className="about-achievement">
            <h1>10+</h1>
            <p>PROJECTS COMPLETED</p>
        </div>
        <hr />
      </div>
    </div>
  )
}

export default About
