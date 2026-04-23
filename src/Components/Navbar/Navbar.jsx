import { useRef, useState, useEffect } from 'react'
import './Navbar.css'
import logo from '../../assets/logo3.svg'
import underline from '../../assets/nav_underline.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import menu_open from '../../assets/menu_open.svg'
import menu_close from '../../assets/menu_close.svg'

const Navbar = () => {
  const [menu, setMenu] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const menuRef = useRef()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const openMenu  = () => { menuRef.current.style.right = '0' }
  const closeMenu = () => { menuRef.current.style.right = '-300px' }

  return (
    <div className={`navbar${scrolled ? ' scrolled' : ''}`}>
      {/* Scroll progress bar */}
      <div className="scroll-bar" style={{ width: `${progress}%` }} />

      <img src={logo} alt="" className='logo' />
      <img src={menu_open} onClick={openMenu} alt="" className='nav-mob-open' />

      <ul ref={menuRef} className="nav-menu">
        <img src={menu_close} onClick={closeMenu} alt="" className="nav-mob-close" />
        {[
          { id: 'home',     label: 'Home',       offset: 100 },
          { id: 'about',    label: 'About Me',   offset: 50  },
          { id: 'services', label: 'Skills',     offset: 50  },
          { id: 'work',     label: 'Portfolio',  offset: 50  },
          { id: 'contact',  label: 'Contact',    offset: 50  },
        ].map(({ id, label, offset }) => (
          <li key={id}>
            <AnchorLink className='anchor-link' href={`#${id}`} offset={offset}>
              <p onClick={() => setMenu(id)}>{label}</p>
            </AnchorLink>
            {menu === id ? <img src={underline} alt='' /> : <></>}
          </li>
        ))}
      </ul>

      <div className="nav-connect">
        <AnchorLink className='anchor-link' offset={50} href='#contact'>
          Connect With Me
        </AnchorLink>
      </div>
    </div>
  )
}

export default Navbar
