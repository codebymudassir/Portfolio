import { lazy, Suspense } from 'react'
import { MotionConfig, motion, useScroll } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Experience from './components/Experience'
import bodyFont from '@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2'
import displayFont from '@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2'
import './studio.css'

// Swap each local typeface in only once it can render. Slow connections keep system fonts.
if (typeof FontFace !== 'undefined') {
  for (const [name, url, weight] of [['Manrope', bodyFont, '200 800'], ['SpaceGrotesk', displayFont, '300 700']]) {
    new FontFace(name, `url(${url})`, { weight }).load()
      .then(font => document.fonts.add(font))
      .catch(() => { /* The CSS fallback stays active. */ })
  }
}

const About = lazy(() => import('./components/About'))
const Portfolio = lazy(() => import('./components/Portfolio'))
const Services = lazy(() => import('./components/Services'))
const Motion = lazy(() => import('./components/Motion'))
const Skills = lazy(() => import('./components/Skills'))
const Contact = lazy(() => import('./components/Contact'))
const ContactInfo = lazy(() => import('./components/ContactInfo'))
const Footer = lazy(() => import('./components/Footer'))

export default function App() {
  const { scrollYProgress } = useScroll()
  return (
    <MotionConfig reducedMotion="user">
      <motion.div aria-hidden="true" className="reading-progress" style={{ scaleX: scrollYProgress }} />
      <Navbar />
      <main>
        <Home />
        <Suspense fallback={<div role="status" className="p-8 text-center">Loading section...</div>}>
          <Motion />
          <About />
          <Services />
          <Portfolio />
          <Skills />
          <Experience />
          <Contact />
          <ContactInfo />
          <Footer />
        </Suspense>
      </main>
      <Toaster />
    </MotionConfig>
  )
}
