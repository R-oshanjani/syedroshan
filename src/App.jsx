import React, { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, BriefcaseBusiness, Check, Code2, Github, Linkedin, Mail, MapPin, Menu, Moon, Send, Sparkles, Sun, X, Download, ExternalLink, Terminal, Cpu, Database, Layers3, Phone } from 'lucide-react'

const profile = {
  name: 'Syed Roshan Jani',
  role: 'AI/ML Engineer · Python Developer',
  email: 'roshanjani842@gmail.com',
  phone: '+91 8497924726',
  location: 'Hyderabad, Telangana, India',
  github: 'https://github.com/R-oshanjani',
  linkedin: 'https://www.linkedin.com/in/syed-roshan-jani-b31a53256/',
}

const projects = [
  { title: 'ResearchPilot AI', type: 'AI / GenAI', description: 'An AI research assistant designed to streamline research workflows and help users explore information more effectively.', stack: ['Python', 'Django', 'AI Agents', 'React'], repo: 'https://github.com/R-oshanjani/RESEARCHPILOT-AI', number: '01', accent: 'mint', icon: BrainCircuit },
  { title: 'Generative AI Document Q&A Chatbot', type: 'AI / GenAI', description: 'A retrieval-augmented generation chatbot that lets users ask questions and get grounded answers from their document collection.', stack: ['LangChain', 'RAG', 'FAISS', 'Django REST', 'React'], repo: 'https://github.com/R-oshanjani/rag-chatbot', number: '02', accent: 'violet', icon: Sparkles },
  { title: 'AI Resume Analyzer', type: 'Machine Learning', description: 'A resume analysis and job recommendation application combining NLP, similarity scoring and ML techniques.', stack: ['React', 'Django REST', 'spaCy', 'TF-IDF'], repo: 'https://github.com/R-oshanjani', number: '03', accent: 'blue', icon: Layers3 },
  { title: 'Manufacturing Traceability', type: 'Full Stack', description: 'A production traceability system covering products, suppliers, BOMs, material lots, production orders, inspections and defects.', stack: ['Django', 'React', 'PostgreSQL'], repo: 'https://github.com/R-oshanjani/manufacturing-traceability-system', number: '04', accent: 'orange', icon: Database },
  { title: 'Team Task Manager', type: 'Full Stack', description: 'A team task management application with authentication and task workflows, built with a React frontend and Django API.', stack: ['React', 'Django', 'JWT', 'SQLite'], repo: 'https://github.com/R-oshanjani/Team_Task_Manager', number: '05', accent: 'pink', icon: Code2 },
 
  { title: 'Face Recognition Attendance System', type: 'Machine Learning', description: 'A face-recognition-based attendance project that identifies registered faces and supports automated attendance tracking.', stack: ['Python', 'Computer Vision', 'Face Recognition', 'OpenCV'], repo: 'https://github.com/R-oshanjani/Face-Recognition-Attendance-System_', number: '07', accent: 'blue', icon: BrainCircuit },
]

const skillGroups = [
  { title: 'AI & Generative AI', icon: BrainCircuit, skills: ['Machine Learning', 'Deep Learning', 'RAG', 'LangChain', 'LangGraph', 'LlamaIndex', 'FAISS', 'Chroma', 'Prompt Engineering', 'Hugging Face'] },
  { title: 'Backend & APIs', icon: Terminal, skills: ['Python', 'Django', 'Django REST Framework', 'REST APIs', 'JWT', 'SQL'] },
  { title: 'Frontend', icon: Code2, skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { title: 'Data & Tools', icon: Database, skills: ['PostgreSQL', 'MySQL', 'SQLite', 'Pandas', 'NumPy', 'Scikit-learn', 'Git', 'GitHub', 'Docker'] },
]

const filters = ['All', 'AI / GenAI', 'Machine Learning', 'Full Stack', 'Data Science']
const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .55, ease: 'easeOut' } } }

function SectionHeading({ eyebrow, title, note }) {
  return <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: .25 }} className="section-heading">
    <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
    <h2>{title}</h2>{note && <p>{note}</p>}
  </motion.div>
}

function App() {
  const [dark, setDark] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('All')
  const [copied, setCopied] = useState(false)
  const reduceMotion = useReducedMotion()
  const visibleProjects = projects.filter(p => filter === 'All' || p.type === filter)

  useEffect(() => {
    document.documentElement.classList.toggle('light-mode', !dark)
  }, [dark])

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800) }
    catch { window.location.href = `mailto:${profile.email}` }
  }

  const trackPointer = (event) => {
    const shell = event.currentTarget
    const rect = shell.getBoundingClientRect()
    shell.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    shell.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  const tiltCard = (event) => {
    if (reduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - .5
    const y = (event.clientY - rect.top) / rect.height - .5
    event.currentTarget.style.setProperty('--rx', `${y * -7}deg`)
    event.currentTarget.style.setProperty('--ry', `${x * 9}deg`)
  }

  const resetTilt = (event) => {
    event.currentTarget.style.setProperty('--rx', '0deg')
    event.currentTarget.style.setProperty('--ry', '0deg')
  }

  const closeMenu = () => setMenuOpen(false)
  const nav = [['About', '#about'], ['Experience', '#experience'], ['Skills', '#skills'], ['Projects', '#projects'], ['Contact', '#contact']]

  return <div className="site-shell" onMouseMove={trackPointer}>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/><div className="grid-overlay"/>
    <header className="topbar">
      <a href="#home" className="brand" onClick={closeMenu}><span className="brand-mark">R<span>.</span></span><span>ROSHAN<span className="brand-muted">/DEV</span></span></a>
      <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>{nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}</nav>
      <div className="top-actions"><button className="icon-button" aria-label="Toggle color theme" onClick={() => setDark(v => !v)}>{dark ? <Sun size={17}/> : <Moon size={17}/>}</button><a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a><button className="icon-button mobile-menu" aria-label="Toggle menu" onClick={() => setMenuOpen(v => !v)}>{menuOpen ? <X/> : <Menu/>}</button></div>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div initial="hidden" animate="show" variants={fadeUp} className="availability"><span className="pulse-dot"/> OPEN TO OPPORTUNITIES <span className="availability-line"/></motion.div>
          <motion.p initial="hidden" animate="show" variants={{...fadeUp, show:{...fadeUp.show, transition:{delay:.08,duration:.55}}}} className="hero-kicker">HELLO, I'M</motion.p>
          <motion.h1 initial="hidden" animate="show" variants={{...fadeUp, show:{...fadeUp.show, transition:{delay:.14,duration:.65}}}}>Syed Roshan<br/><span>Jani<span className="hero-period">.</span></span></motion.h1>
          <motion.p initial="hidden" animate="show" variants={{...fadeUp, show:{...fadeUp.show, transition:{delay:.22,duration:.55}}}} className="hero-role">AI/ML Engineer <span>×</span> Python Developer</motion.p>
          <motion.p initial="hidden" animate="show" variants={{...fadeUp, show:{...fadeUp.show, transition:{delay:.3,duration:.55}}}} className="hero-description">I build practical software with intelligent systems — from AI-powered applications and RAG pipelines to reliable backend APIs.</motion.p>
          <motion.div initial="hidden" animate="show" variants={{...fadeUp, show:{...fadeUp.show, transition:{delay:.38,duration:.55}}}} className="hero-buttons"><a href="#projects" className="button-primary">Explore my work <ArrowUpRight size={17}/></a><a href="#contact" className="button-quiet">Get in touch <ArrowRight size={16}/></a></motion.div>
          <motion.div initial="hidden" animate="show" variants={fadeUp} className="hero-meta"><span><MapPin size={14}/>{profile.location}</span><span className="meta-divider"/><span><span className="pulse-dot small"/> Available for full-time roles</span></motion.div>
        </div>
        <motion.div className="hero-art" initial={{opacity:0,scale:.88,rotateY:-14}} animate={{opacity:1,scale:1,rotateY:0}} transition={{duration:.9,delay:.18}}>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
          <motion.div className="core-card profile-card" animate={reduceMotion ? {} : { y:[0,-12,0], rotateZ:[-1,1,-1] }} transition={{duration:7,repeat:Infinity,ease:'easeInOut'}}>
            <img src="/assets/roshan-profile.jpeg" alt="Syed Roshan Jani" />
            <div className="profile-scan"/>
            <div className="profile-topline"><span>PORTRAIT / 001</span><span className="live-tag">AVAILABLE</span></div>
            <div className="profile-overlay"><span className="profile-index">SRJ</span><div><span>AI/ML ENGINEER</span><b>Hyderabad, India</b></div></div>
          </motion.div>
          <motion.div className="float-chip chip-ai" animate={reduceMotion?{}:{y:[0,-8,0]}} transition={{duration:4,repeat:Infinity}}><BrainCircuit size={17}/><span>AI / ML</span></motion.div>
          <motion.div className="float-chip chip-python" animate={reduceMotion?{}:{y:[0,9,0]}} transition={{duration:5,repeat:Infinity}}><Code2 size={17}/><span>PYTHON</span></motion.div>
          <motion.div className="float-chip chip-api" animate={reduceMotion?{}:{y:[0,-6,0]}} transition={{duration:4.5,repeat:Infinity}}><Cpu size={17}/><span>GEN AI</span></motion.div>
          <div className="art-caption">TURNING IDEAS INTO<br/><b>WORKING SOFTWARE.</b></div>
        </motion.div>
        <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="stats-strip section-wrap" aria-label="Quick profile facts"><div><strong>6<span>+</span></strong><small>MONTHS INTERNSHIP</small></div><div><strong>AI<span>/</span>ML</strong><small>CORE FOCUS</small></div><div><strong>8.3<span>/10</span></strong><small>B.TECH CGPA</small></div><div><strong>BUILD<span>.</span></strong><small>LEARN · ITERATE</small></div></section>

      <section className="content-section section-wrap" id="about"><SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curiosity into<br/><em>capability.</em></>} note="I enjoy working at the intersection of software engineering and applied AI."/>
        <div className="about-grid"><motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{once:true}} className="about-main"><p className="about-lead">I'm a B.Tech graduate in Artificial Intelligence & Machine Learning, focused on building useful products with Python, modern web technologies and AI.</p><p>During my AI Developer internship at Vitel Global, I worked on API development and frontend integration for a payroll RAG chatbot, and explored local AI models for resume parsing. I like understanding a problem end-to-end — data, model, API and user experience — rather than treating technology as a collection of buzzwords.</p><p>I'm currently looking for an opportunity where I can contribute, learn from experienced engineers and ship dependable software.</p><div className="social-row"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a></div></motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{once:true}} className="about-side"><div className="info-card"><span className="info-icon"><MapPin size={18}/></span><div><small>BASED IN</small><b>Hyderabad, India</b></div></div><div className="info-card"><span className="info-icon"><BriefcaseBusiness size={18}/></span><div><small>LOOKING FOR</small><b>AI / Python opportunities</b></div></div><div className="info-card"><span className="info-icon"><Sparkles size={18}/></span><div><small>INTERESTS</small><b>GenAI · Backend · ML</b></div></div><div className="quote-card"><span>“</span><p>Build things that solve real problems. Keep learning how to build them better.</p><small>MY ENGINEERING MINDSET</small></div></motion.div></div>
      </section>

      <section className="content-section section-wrap" id="experience"><SectionHeading eyebrow="THE JOURNEY SO FAR" title={<>Experience &<br/><em>education.</em></>}/>
        <div className="timeline"><motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{once:true}} className="timeline-item"><div className="timeline-marker"><BriefcaseBusiness size={17}/></div><div className="timeline-content"><div className="timeline-top"><div><span className="eyebrow">PROFESSIONAL EXPERIENCE</span><h3>AI Developer Intern</h3><h4>Vitel Global Tele Services Pvt. Ltd. · Hyderabad</h4></div><span className="date-pill">JAN 2026 — JUN 2026</span></div><ul><li>Contributed to Bharat Payroll RAG Chatbot API development and frontend integration under senior engineer guidance.</li><li>Worked on resume parsing using local AI models to extract and structure candidate information.</li><li>Collaborated with the development team to connect AI capabilities with application workflows.</li></ul><div className="tag-row"><span>Python</span><span>RAG</span><span>API Development</span><span>AI Models</span></div></div></motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{once:true}} className="timeline-item"><div className="timeline-marker"><Layers3 size={17}/></div><div className="timeline-content"><div className="timeline-top"><div><span className="eyebrow">EDUCATION</span><h3>B.Tech — Artificial Intelligence & Machine Learning</h3><h4>Usha Rama College of Engineering and Technology</h4></div><span className="date-pill">GRADUATED 2025</span></div><p className="timeline-note">CGPA: <b>8.3 / 10</b></p></div></motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{once:true}} className="timeline-item"><div className="timeline-marker"><Code2 size={17}/></div><div className="timeline-content"><div className="timeline-top"><div><span className="eyebrow">FOUNDATION</span><h3>Intermediate — MPC</h3><h4>Narayana Junior College</h4></div><span className="date-pill">85%</span></div></div></motion.div>
        </div>
      </section>

      <section className="content-section section-wrap" id="skills"><SectionHeading eyebrow="MY TOOLKIT" title={<>Tools I use to<br/><em>make things work.</em></>} note="A practical toolkit across AI, backend development, frontend and data."/>
        <div className="skills-grid">{skillGroups.map((group, i) => <motion.div key={group.title} variants={fadeUp} initial="hidden" whileInView="show" viewport={{once:true}} transition={{delay:i*.07}} className="skill-card"><div className="skill-card-head"><span className="skill-icon"><group.icon size={19}/></span><h3>{group.title}</h3><span className="skill-count">0{i+1}</span></div><div className="skill-tags">{group.skills.map(skill=><span key={skill}>{skill}</span>)}</div></motion.div>)}</div>
      </section>

      <section className="content-section section-wrap" id="projects"><SectionHeading eyebrow="SELECTED WORK" title={<>Projects with a<br/><em>purpose.</em></>} note="A selection of projects across AI applications, machine learning and full-stack development."/>
        <div className="project-toolbar"><span className="project-count">{String(visibleProjects.length).padStart(2,'0')} PROJECTS</span><div className="filter-row">{filters.map(f=><button key={f} onClick={()=>setFilter(f)} className={filter===f?'filter-active':''}>{f}</button>)}</div></div>
        <div className="projects-grid">{visibleProjects.map((project,i)=> <motion.article layout key={project.title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.45,delay:i*.04}} className={`project-card accent-${project.accent}`} onMouseMove={tiltCard} onMouseLeave={resetTilt}><div className="project-top"><span className="project-number">/{project.number}</span><span className="project-type">{project.type}</span><span className="project-symbol"><project.icon size={21}/></span></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-stack">{project.stack.map(s=><span key={s}>{s}</span>)}</div><a href={project.repo} target="_blank" rel="noreferrer" className="project-link">VIEW ON GITHUB <ArrowUpRight size={15}/></a></motion.article>)}</div>
        <div className="github-banner"><div><span className="eyebrow">MORE EXPERIMENTS, MORE CODE</span><h3>Explore my GitHub repositories.</h3></div><a href={profile.github} target="_blank" rel="noreferrer" className="button-outline"><Github size={17}/> Visit GitHub <ArrowUpRight size={15}/></a></div>
      </section>

      <section className="contact-section section-wrap" id="contact"><div className="contact-panel"><div className="contact-glow"/><div className="contact-copy"><span className="eyebrow"><span className="eyebrow-dot"/> HAVE A ROLE OR PROJECT IN MIND?</span><h2>Let's build<br/><em>something useful.</em></h2><p>I'm open to full-time opportunities in AI/ML engineering, Python development and related software roles.</p><div className="contact-details"><span><MapPin size={15}/>{profile.location}</span><span><Mail size={15}/>{profile.email}</span><a href={`tel:${profile.phone.replace(/\s/g, '')}`}><Phone size={15}/>{profile.phone}</a></div></div><div className="contact-actions"><a className="button-primary" href={`mailto:${profile.email}?subject=Opportunity%20for%20Syed%20Roshan%20Jani`}>Email me <Send size={16}/></a><a className="button-quiet" href={`tel:${profile.phone.replace(/\s/g, '')}`}>Call me <Phone size={16}/></a><button className="button-quiet copy-button" onClick={copyEmail}>{copied?<Check size={16}/>:<Mail size={16}/>} {copied?'Email copied':'Copy email'}</button><div className="contact-social"><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a></div></div></div></section>
    </main>

    <footer className="footer section-wrap"><a href="#home" className="brand"><span className="brand-mark">R<span>.</span></span><span>ROSHAN<span className="brand-muted">/DEV</span></span></a><span>DESIGNED & BUILT WITH CURIOSITY · © {new Date().getFullYear()}</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
  </div>
}

export default App
