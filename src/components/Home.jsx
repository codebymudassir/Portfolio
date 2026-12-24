import { useEffect, useRef } from 'react'
import { ReactTyped } from 'react-typed'
import { useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Boxes, Cpu, Infinity as Loop, Download } from 'lucide-react'
import { FaGithub, FaLinkedin, FaReact, FaNodeJs } from 'react-icons/fa'
import { SiExpress, SiMongodb } from 'react-icons/si'
import Chatbot from './Chatbot'
import './Home.css'

const roles = ['Programmer', 'Developer', 'Coder', 'Full Stack Developer', 'MERN Stack Developer']
const portrait = 'https://ik.imagekit.io/njsyfvk79/ChatGPT%20Image%2024%20Apr%202026,%2014_43_41.png'

function Portrait() {
  const stage = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const host = stage.current
    const image = host.querySelector('img')
    if (reduce || navigator.connection?.saveData) return

    // Keep the real photo visible while Three loads, and on devices without WebGL.
    let cancelled = false
    let dispose
    Promise.all([import('./portraitScene'), image.decode()]).then(([scene]) => {
      if (!cancelled) dispose = scene.mountPortrait(host, image)
    }).catch(() => host.classList.remove('rendered'))
    return () => {
      cancelled = true
      dispose?.()
    }
  }, [reduce])

  return (
    <div className="portrait" ref={stage}>
      <img className="portrait-photo" src={portrait} crossOrigin="anonymous"
        onError={e => {
          const img = e.currentTarget
          if (img.crossOrigin) {
            img.removeAttribute('crossorigin')
            img.src = portrait
          } else if (img.src === portrait) img.src = import.meta.env.BASE_URL + 'mudassir.png'
        }}
        alt="Mudassir — Full Stack MERN Developer" />
      <span className="floating-tag stack"><Boxes />MERN Stack</span>
      <span className="floating-tag ai"><Cpu />AI-Driven</span>
      <span className="floating-tag ops"><Loop />DevOps</span>
    </div>
  )
}

export default function Home() {
  const reduce = useReducedMotion()
  return (
    <section id="home">
      <div className="home-inner">
        <div className="intro">
          <p className="welcome">Welcome to my portfolio</p>
          <h1>
            <span className="hello">Hello, I&apos;m</span>
            <span className="name">Mudassir<span>.</span></span>
            <span className="roles">— a {reduce ? 'Full Stack Developer' :
              <ReactTyped strings={roles} typeSpeed={60} backSpeed={36} backDelay={2100} loop />}
            </span>
          </h1>
        </div>
        <div className="visual">
          <Portrait />
          <span className="availability">Available for new opportunities</span>
        </div>
        <div className="details">
          <p className="description">
            As a Full-Stack MERN Developer, I engineer scalable, AI-driven web
            applications that transform complex business needs into high-performance
            solutions. I architect robust systems — from intuitive React frontends to
            secure Node.js backends. By leveraging JavaScript-based Generative AI,
            Docker containerization, and Kubernetes orchestration, I deliver
            intelligent, production-ready ecosystems designed for dynamic scaling
            and automated deployment.
          </p>
          <div className="actions">
            <a className="resume" href="./mudassir.pdf" download="Mudassir_Ahmad_Resume.pdf">
              <Download size={17} />Download Resume
            </a>
            <a href="#Contact">Get in touch<ArrowUpRight size={18} /></a>
          </div>
          <div className="connections">
            <div>
              <p>Available on</p>
              <a href="https://github.com/Mudassir-ahmad551080" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
              <a href="https://www.linkedin.com/in/codebymudassir/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
            </div>
            <div>
              <p>Currently working with</p>
              <SiMongodb title="MongoDB" /><SiExpress title="Express" /><FaReact title="React" /><FaNodeJs title="Node.js" />
            </div>
          </div>
        </div>
      </div>
      <Chatbot />
    </section>
  )
}
