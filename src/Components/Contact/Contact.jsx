import { motion } from 'framer-motion'
import './Contact.css'
import mail_icon from '../../assets/mail_icon.svg'
import location_icon from '../../assets/location_icon.svg'
import call_icon from '../../assets/call_icon.svg'

const Contact = () => {
  const onSubmit = async (event) => {
    event.preventDefault()
    const formData = new FormData(event.target)
    formData.append('access_key', '8ae22008-cfb6-4c33-af7e-3e30c0d76383')
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.fromEntries(formData)),
    }).then(r => r.json())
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
        <span className="title-tag">Say hello</span>
        <h1>Get in touch</h1>
      </motion.div>

      <div className="contact-section">
        <motion.div
          className="contact-left"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75 }}
          viewport={{ once: true }}
        >
          <h1>Let&apos;s talk</h1>
          <p>
            I&apos;m currently available for new projects — feel free to send me
            a message about anything you&apos;d like me to work on. You can reach
            me anytime.
          </p>
          <div className="contact-details">
            {[
              { icon: mail_icon,     text: 'jeliyanr@gmail.com' },
              { icon: call_icon,     text: '+91 7628012926' },
              { icon: location_icon, text: 'Agartala, Tripura' },
            ].map(({ icon, text }) => (
              <div className="contact-detail" key={text}>
                <div className="contact-icon-wrap">
                  <img src={icon} alt="" />
                </div>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          className="contact-right"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75 }}
          viewport={{ once: true }}
        >
          <label>Your Name</label>
          <input type="text"  placeholder="Enter your name"  name="name" />
          <label>Your Email</label>
          <input type="email" placeholder="Enter your email" name="email" />
          <label>Your Message</label>
          <textarea name="message" rows="7" placeholder="What would you like to work on?" />
          <motion.button
            type="submit"
            className="contact-submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Send message
          </motion.button>
        </motion.form>
      </div>
    </div>
  )
}

export default Contact
