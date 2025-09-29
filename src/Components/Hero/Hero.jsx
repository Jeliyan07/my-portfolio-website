import React from 'react'
import './Hero.css'
import profile_img1 from '../../assets/profile_img1.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
//importing resume
import myResumePDF from '../../assets/JeliyanCV.pdf'


const Hero = () => {
  return (
    <div id='home' className='hero'>
      <img src={profile_img1} alt="" className='profile-img' />
      <h1><span>I am Jeliyan Reang,</span> a developer passionate about building end-to-end web solutions and intelligent applications.</h1>
      <p>Aspiring developer passionate about creating modern web solutions and contributing to the tech world.</p>
      <div className="hero-action">
        <div className="hero-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect with me</AnchorLink></div>
            <a href={myResumePDF} target="_blank" rel="noopener noreferrer" className="hero-resume">
            My resume
        </a>
      </div>
    </div>
  )
}

export default Hero
