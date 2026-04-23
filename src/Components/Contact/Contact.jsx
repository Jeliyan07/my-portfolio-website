import { motion } from 'framer-motion'
import './Contact.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import mail_icon from '../../assets/mail_icon.svg'
import location_icon from '../../assets/location_icon.svg'
import call_icon from '../../assets/call_icon.svg'

const Contact = () => {

  const onSubmit = async (event) => {
    event.preventDefault()
    const formData = new FormData(event.target)
    formData.append('access_key', '8ae22008-cfb6-4c33-af7e-3e30c0d76383')
    const json = JSON.stringify(Object.fromEntries(formData))
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: json,
    }).then((r) => r.json())
    alert(res.message)
  }

  return (
    <div id='contact' className='contact'>
      <motion.div
        className="title-box"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h1>Get in touch</h1>
        <img src={theme_pattern} alt="" />
      </motion.div>

      <div className="contact-section">
        <motion.div
          className="contact-left"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h1>Let&apos;s talk</h1>
          <p>
            I&apos;m currently available to take on new projects, so feel free to
            send me a message about anything you&apos;d like me to work on. You
            can contact me anytime.
          </p>
          <div className="contact-details">
            <div className="contact-detail">
              <img src={mail_icon} alt="" />
              <p>jeliyanr@gmail.com</p>
            </div>
            <div className="contact-detail">
              <img src={call_icon} alt="" />
              <p>+91 7628012926</p>
            </div>
            <div className="contact-detail">
              <img src={location_icon} alt="" />
              <p>Agartala, Tripura</p>
            </div>
          </div>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          className="contact-right"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <label>Your Name</label>
          <input type="text" placeholder="Enter your name" name="name" />
          <label>Your Email</label>
          <input type="email" placeholder="Enter your email" name="email" />
          <label>Write your message here</label>
          <textarea name="message" rows="8" placeholder="Enter your message" />
          <motion.button
            type="submit"
            className="contact-submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Submit now
          </motion.button>
        </motion.form>
      </div>
    </div>
  )
}

export default Contact
