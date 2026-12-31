import { Fragment, useLayoutEffect, useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, ChevronRight, Github } from 'lucide-react';
import useSectionMotion from './useSectionMotion';
import virtual from '../img/e-2.png';
import ecommerce1 from '../img/e-1.png';
import next from '../img/next.png';
import './Portfolio.css';

const categories = ['All', 'AI', 'Full-Stack', 'Frontend'];

const projects = [
  {
    img: 'https://ik.imagekit.io/njsyfvk79/resume.PNG',
    label: 'AI Resume Builder & Interview Prep',
    title: 'AI-Driven Resume Builder, Resume Analyzer & Interview Prep Platform',
    desc: 'A full-stack intelligent career platform built with the MERN stack and Generative AI. Includes AI-powered resume generation with real-time feedback, ATS score analysis, job-description matching, and an AI interview coach with dynamic Q&A.',
    tech: ['Generative AI', 'MongoDB', 'Express.js', 'React.js', 'Node.js', 'Redux Toolkit', 'Groq SDK', 'Tailwind CSS', 'JWT Auth'],
    highlights: ['ATS score analysis', 'AI interview coach', 'Real-time feedback'],
    category: 'AI',
    status: 'Live',
    projectLink: 'https://resume-frontend-psi-one.vercel.app',
    codeLink: 'https://github.com/Mudassir-ahmad551080/Ai-Driven-Resume-Builder-Software',
  },
  {
    img: 'https://ik.imagekit.io/njsyfvk79/codereview.PNG',
    label: 'AI Code Review',
    title: 'AI-Powered Code-Review Tool',
    desc: 'A full-stack AI code-review platform with MERN + Generative AI. Provides real-time code analysis, quality scoring, tailored improvement suggestions, and an AI optimization coach.',
    tech: ['Generative AI', 'MongoDB', 'Express.js', 'React.js', 'Node.js', 'Groq SDK', 'Tailwind CSS', 'REST API'],
    highlights: ['Quality scoring', 'Improvement suggestions', 'Optimization coach'],
    category: 'AI',
    status: 'Live',
    projectLink: 'https://code-review-one-liard.vercel.app/',
    codeLink: 'https://github.com/Mudassir-ahmad551080/Ai-Powered-CodeReview-Tool',
  },
  {
    img: 'https://ik.imagekit.io/njsyfvk79/blog.PNG',
    label: 'Full-Stack Blog',
    title: 'Full-Stack Blog Application',
    desc: 'MERN blog platform with auth, publishing workflows, comments and a responsive editor experience.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT Auth', 'Tailwind CSS', 'REST API'],
    highlights: ['User auth', 'Publishing workflows', 'Comments'],
    category: 'Full-Stack',
    status: 'Live',
    projectLink: 'https://app-dq2ir91oeuwx.appmedo.com/',
    codeLink: 'https://github.com/Mudassir-ahmad551080',
  },
  {
    img: 'https://ik.imagekit.io/njsyfvk79/ecommerce.PNG',
    label: 'MERN E-Commerce',
    title: 'MERN E-Commerce Ecosystem',
    desc: 'Production-grade platform with REST API, JWT auth and complex MongoDB relationships. Handles real-time inventory and payments.',
    tech: ['MongoDB', 'Express', 'React', 'Node', 'Redux', 'Tailwind CSS'],
    highlights: ['Real-time inventory', 'Payments', 'Auth flows'],
    category: 'Full-Stack',
    status: 'Live',
    projectLink: 'https://e-commerce-frontend-gray-ten.vercel.app/',
    codeLink: 'https://github.com/Mudassir-ahmad551080/E-Commerce',
  },
  {
    img: next,
    label: 'Next.js Storefront',
    title: 'Next.js Storefront',
    desc: 'High-performance SSR storefront with optimized images, SEO best practices and a modern Tailwind UI.',
    tech: ['Next.js', 'Tailwind', 'SSR', 'Vercel'],
    highlights: ['SSR', 'SEO', 'Optimized images'],
    category: 'Frontend',
    status: 'Live',
    projectLink: 'https://next-app-six-iota.vercel.app/',
    codeLink: 'https://github.com/Mudassir-ahmad551080/Next-app',
  },
  {
    img: ecommerce1,
    label: 'React E-Commerce',
    title: 'React E-Commerce',
    desc: 'Client-centric shopping platform focused on component reusability, Context API state management and fluid animations.',
    tech: ['React.js', 'Context API', 'CSS Modules'],
    highlights: ['Component reuse', 'Context API', 'Animations'],
    category: 'Frontend',
    status: 'Live',
    projectLink: 'https://e-com-xi-black.vercel.app/',
    codeLink: 'https://github.com/Mudassir-ahmad551080/E-Com',
  },
  {
    img: virtual,
    label: 'AI Voice Assistant',
    title: 'AI Voice Assistant',
    desc: 'Futuristic voice-controlled assistant capable of web navigation and basic commands, engineered with the Web Speech API.',
    tech: ['Vanilla JS', 'Web Speech API', 'Voice UI'],
    highlights: ['Voice commands', 'Web navigation', 'Hands-free UI'],
    category: 'AI',
    status: 'Live',
    projectLink: 'https://virtual-assistan.netlify.app/',
    codeLink: 'https://github.com/Mudassir-ahmad551080/assistant',
  },
];

const narrowScreen = window.matchMedia('(max-width: 799px)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const spring = { stiffness: 185, damping: 24 };

function useMedia(query) {
  const [matches, setMatches] = useState(query.matches);
  useLayoutEffect(() => {
    const onChange = event => setMatches(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

export default function Portfolio() {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(projects[0]);
  const mobile = useMedia(narrowScreen);
  const reduce = useMedia(reducedMotion);
  const [expanded, setExpanded] = useState(false);
  const preview = mobile && !expanded ? null : selected;
  const filtered = category === 'All' ? projects : projects.filter(p => p.category === category);
  const section = useSectionMotion(reduce ? null : category + (preview?.title ?? ''));
  const activeRow = useRef(null);
  const revealRow = useRef(false);
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  // On a phone the previous preview may have collapsed above the tapped row.
  useLayoutEffect(() => {
    if (!revealRow.current) return;
    revealRow.current = false;
    if (mobile && preview) {
      activeRow.current.scrollIntoView({ block: 'start', behavior: reduce ? 'instant' : 'smooth' });
    }
  }, [preview, mobile, reduce]);

  function filterBy(nextCategory) {
    setCategory(nextCategory);
    if (nextCategory !== 'All' && selected.category !== nextCategory) {
      setSelected(projects.find(p => p.category === nextCategory));
    }
    setExpanded(false);
  }

  function selectProject(project) {
    revealRow.current = mobile;
    setExpanded(mobile && preview !== project);
    setSelected(project);
  }

  function tilt(event) {
    if (reduce || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    rotateX.set((0.5 - (event.clientY - rect.top) / rect.height) * 9);
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 12);
  }

  return (
    <section id="projects" ref={section} aria-labelledby="projects-heading">
      <div className="work-wrap">
        <div className="work-heading">
          <div>
            <p className="work-eyebrow">Selected Work</p>
            <h2 id="projects-heading">Featured <span className="gradient-text">Projects</span></h2>
          </div>
          <div className="work-filters" role="group" aria-label="Filter projects by category">
            {categories.map(name => (
              <button type="button" key={name} aria-pressed={category === name}
                onClick={() => filterBy(name)}>
                {name}<span>{name === 'All' ? projects.length : projects.filter(p => p.category === name).length}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only">A curated selection of full-stack and AI-driven applications — engineered for performance, shipped for users.</p>
        <div className="work-browser">
          {filtered.map(project => {
            const active = preview === project;
            const number = String(projects.indexOf(project) + 1).padStart(2, '0');
            return (
              <Fragment key={project.title}>
                <button type="button" className="work-row" ref={active ? activeRow : null}
                  data-reveal={reduce ? undefined : 0}
                  aria-expanded={mobile ? active : undefined}
                  aria-pressed={mobile ? undefined : active}
                  aria-controls={active ? 'work-preview' : undefined}
                  onClick={() => selectProject(project)}>
                  <span className="work-number">{number}</span>
                  <img src={project.img} alt="" loading="lazy" />
                  <span className="work-label">{project.label}<small>{project.category}</small></span>
                  <ChevronRight size={17} aria-hidden="true" />
                </button>
                {active && (
                  <article id="work-preview" aria-labelledby="work-title">
                    <div className="work-visual" data-depth={reduce ? undefined : ''} onPointerMove={tilt}
                      onPointerLeave={() => { rotateX.set(0); rotateY.set(0); }}>
                      <div className="work-camera">
                        <motion.div className="work-window" style={reduce ? {} : { rotateX, rotateY }}>
                          <div className="work-toolbar" aria-hidden="true">
                            <i /><i /><i />
                          </div>
                          <img src={project.img} alt={project.title + ' screenshot'} loading="lazy" />
                        </motion.div>
                      </div>
                    </div>
                    <div className="work-copy">
                      <div className="work-meta">
                        <span>Project {number} / {project.category}</span>
                        <span className="work-status">{project.status}</span>
                      </div>
                      <h3 id="work-title" aria-live="polite">{project.title}</h3>
                      <p>{project.desc}</p>
                      <details>
                        <summary>Features &amp; tech stack <ChevronDown size={15} aria-hidden="true" /></summary>
                        <ul aria-label="Key features">
                          {project.highlights.map(feature => (
                            <li key={feature}><Check size={13} aria-hidden="true" />{feature}</li>
                          ))}
                        </ul>
                        <ul aria-label="Tech stack" className="work-tools">
                          {project.tech.map(tool => <li key={tool}>{tool}</li>)}
                        </ul>
                      </details>
                      <div className="work-actions">
                        <a href={project.projectLink} target="_blank" rel="noopener noreferrer"
                          aria-label={'Open live demo of ' + project.title}>
                          Live Demo <ArrowUpRight size={16} />
                        </a>
                        <a href={project.codeLink} target="_blank" rel="noopener noreferrer"
                          aria-label={'View source code of ' + project.title}>
                          <Github size={15} /> Source Code
                        </a>
                      </div>
                    </div>
                  </article>
                )}
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
