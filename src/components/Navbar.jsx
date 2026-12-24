import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Link } from 'react-scroll'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import DigitalTimer from './DigitalTimer'

const items = ['Home', 'About', 'Services', 'Projects', 'Skills', 'Experience', 'Contact']

export default function Navbar() {
  const [menu, setMenu] = useState(false)
  const [theme, setTheme] = useTheme()
  const reduce = useReducedMotion()
  const dark = theme === 'dark'

  return (
    <header className="site-header" onKeyDown={e => e.key === 'Escape' && setMenu(false)}>
      <div className="header-inner">
        <a className="wordmark" href="#home" onClick={() => setMenu(false)}>
          <svg width="40" height="36" viewBox="0 0 40 36" fill="none" aria-hidden="true">
            <path d="M2 30 10 6 18 20 28 6 35 30M12 30 15 22M24 22 27 30" stroke="currentColor" strokeWidth="4.4" strokeLinejoin="round" />
          </svg>
          <span>Mudassir<small>Software Developer</small></span>
        </a>
        <nav id="navigation" className={menu ? 'is-open' : ''} aria-label="Main">
          {items.map(label => {
            const target = label === 'Contact' ? label : label.toLowerCase()
            return (
              <Link key={target} href={`#${target}`} to={target} onClick={() => setMenu(false)}
                spy smooth={!reduce} duration={reduce ? 0 : 520} offset={-76} activeClass="active">
                {label}
              </Link>
            )
          })}
        </nav>
        <div className="utilities">
          <DigitalTimer />
          <button type="button" onClick={() => setTheme(dark ? 'light' : 'dark')}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {dark ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button type="button" className="menu-trigger" aria-label="Menu" aria-controls="navigation"
            aria-expanded={menu} onClick={() => setMenu(!menu)}>
            {menu ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  )
}
