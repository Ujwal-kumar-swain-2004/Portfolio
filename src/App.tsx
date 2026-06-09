import { useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpenCheck,
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  Code2,
  Database,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  Trophy,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react'

const LINKS = {
  githubPrimary: 'https://github.com/Ujwal-kumar-swain-2004',
  githubArchive: 'https://github.com/Ujwal-kumar-swain-2005',
  linkedin: 'https://www.linkedin.com/in/ujwal-swain-2839732b1/',
  email: 'mailto:your.email@example.com',
  resume: '/Ujwal-Kumar-Swain-Resume.pdf',
  codeforces: 'https://codeforces.com/profile/ujwalcoderhunter',
  leetcode: 'https://leetcode.com/u/ujwalkumarswain/',
  geekforgeeks:'https://www.geeksforgeeks.org/profile/ujwalswpwqz',
}

type Project = {
  title: string
  eyebrow: string
  description: string
  tech: string[]
  github: string
  demo?: string
  caseStudy?: string
  featured?: boolean
}

const projects: Project[] = [
  {
    title: 'Money Manager',
    eyebrow: 'Personal finance & expense sharing',
    description:
      'A full-stack finance platform for expense tracking, budgeting, recurring transactions, family expense sharing, settlements, AI-powered insights, and analytics dashboards.',
    tech: ['Spring Boot', 'React', 'PostgreSQL', 'Spring Security', 'JWT', 'Spring AI', 'Docker'],
    github: 'https://github.com/Ujwal-kumar-swain-2004/Money_Manager',
    demo: 'https://money-manager-eight-smoky.vercel.app/home',
    caseStudy: '#',
    featured: true,
  },
  {
    title: 'EchoTalk',
    eyebrow: 'Anonymous random video chat',
    description:
      'A real-time video chat product with WebRTC matchmaking, moderation, reporting, banning, and rate limiting built for safe, low-latency conversations.',
    tech: ['React', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'Redis', 'Socket.IO', 'WebRTC', 'Docker'],
    github: 'https://github.com/Ujwal-kumar-swain-2004/echotalk',
    demo: 'https://echotalk-seven.vercel.app/',
    caseStudy: '#',
    featured: true,
  },
  {
    title: 'NexChat',
    eyebrow: 'Real-time team collaboration',
    description:
      'Room-based messaging with WebSocket and STOMP, file sharing, reactions, collaborative whiteboards, secure authentication, and AI chat assistance.',
    tech: ['Spring Boot', 'React', 'WebSocket', 'STOMP', 'MongoDB', 'Spring AI', 'JWT'],
    github: 'https://github.com/Ujwal-kumar-swain-2004/discord-clone',
    demo: '#',
  },
  {
    title: 'Salon Booking API',
    eyebrow: 'Distributed booking backend',
    description:
      'A microservices-based backend with service discovery, centralized routing, identity management, asynchronous messaging, and containerized services.',
    tech: ['Spring Boot', 'Microservices', 'Eureka', 'API Gateway', 'Keycloak', 'RabbitMQ', 'Docker'],
    github: 'https://github.com/Ujwal-kumar-swain-2005/salon-appointment-system',
  },
  {
    title: 'Stock Management',
    eyebrow: 'Inventory operations platform',
    description:
      'An inventory management application designed to streamline product tracking, stock movement, and day-to-day operational visibility.',
    tech: ['JavaScript', 'Inventory Management', 'Full Stack'],
    github: 'https://github.com/Ujwal-kumar-swain-2005/Stock_Management',
  },
  {
    title: 'Topic Modelling NLP',
    eyebrow: 'Machine learning & text intelligence',
    description:
      'An NLP project for discovering latent themes in document collections through text preprocessing, feature extraction, and topic modelling workflows.',
    tech: ['Python', 'NLP', 'Machine Learning', 'Topic Modelling'],
    github: 'https://github.com/Ujwal-kumar-swain-2005/topic_modelling_nlp',
  },
  {
    title: 'Team Optimization Portal (TOP)',
    eyebrow: 'Machine learning & text intelligence',
    description:
      'Team Optimization Portal (TOP)—an enterprise-grade Developer Intelligence & Incident Response Workspace. TOP is engineered to convert complex, jargon-heavy developer database rows, stack trace logs, and pipeline events into highly structured, plain-English summaries for developers and managers alike.',
    tech: ['Python', 'NLP', 'Machine Learning','Javascript'],
    github: 'https://github.com/Ujwal-kumar-swain-2004/TeamOptimization',
  },
  {
    title: 'Credit Card Fraud Detection',
    eyebrow: 'Machine learning & text intelligence',
    description:
      'This project uses machine learning to detect fraudulent credit card transactions. It downloads the real OpenML credit card fraud dataset on the first run and caches it in data/creditcard_openml.csv.',
    tech: ['Python', 'ML', 'Machine Learning', 'CSV FILE'],
    github: 'https://github.com/Ujwal-kumar-swain-2004/Fraud_Credit_system',
  },
  {
    title: 'AI Student Fitness & Diet Planner',
    eyebrow: 'Machine learning & text intelligence',
    description:
      'A production-oriented full-stack fitness planning product for students. It combines a premium responsive React experience with a secured Spring Boot API, structured Gemini plan generation, progress tracking, health warnings, plan history, and PDF exports.',
    tech: ['PostgreSQL/Neon in production','Spring Boot 3.5','Spring Ai',' React 19, Vite, TypeScript,'],
    github: 'https://github.com/Ujwal-kumar-swain-2004/Fitness_APP',
  }
  
]

const skillGroups: { title: string; icon: LucideIcon; skills: string[] }[] = [
  { title: 'Languages', icon: Code2, skills: ['Java', 'JavaScript', 'TypeScript', 'SQL', 'C++', 'Python'] },
  {
    title: 'Backend',
    icon: Server,
    skills: ['Spring Boot', 'Spring Security', 'REST APIs', 'Microservices', 'WebSocket', 'JWT', 'OAuth2'],
  },
  { title: 'Frontend', icon: Layers3, skills: ['React', 'Tailwind CSS', 'HTML', 'CSS', 'Recharts'] },
  { title: 'Databases', icon: Database, skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'] },
  { title: 'Tools', icon: TerminalSquare, skills: ['Docker', 'Git', 'GitHub', 'Maven', 'Postman', 'Linux'] },
  {
    title: 'Core CS',
    icon: BrainCircuit,
    skills: ['DSA', 'DBMS', 'Operating Systems', 'Computer Networks', 'System Design'],
  },
]

const certifications = [
  { title: 'CCNA 1', subtitle: 'Introduction to Networks', category: 'Networking' },
  { title: 'CCNA 2', subtitle: 'Switching, Routing & Wireless Essentials', category: 'Networking' },
  { title: 'CCNA 3', subtitle: 'Enterprise Networking, Security & Automation', category: 'Networking' },
  { title: 'Networking Basics', subtitle: 'Core networking concepts and protocols', category: 'Networking' },
  { title: 'Python 1', subtitle: 'Python programming fundamentals', category: 'Programming' },
  { title: 'Python 2', subtitle: 'Intermediate Python programming', category: 'Programming' },
  { title: 'Java Full Stack Developer', subtitle: 'End-to-end Java application development', category: 'Development' },
  { title: 'Java DSA', subtitle: 'Data structures and algorithms with Java', category: 'Computer Science' },
  {title:'C++',subtitle:'Core C++',category:'Computer Science'},
]

const navItems = ['About', 'Skills', 'Certifications', 'Projects', 'Achievements', 'Contact']

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({
  label,
  title,
  description,
}: {
  label: string
  title: string
  description?: string
}) {
  return (
    <Reveal className="section-heading">
      <div className="eyebrow">
        <span className="eyebrow-dot" />
        {label}
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </Reveal>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav-shell">
      <nav className="nav container" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Ujwal Kumar Swain home">
          <span>UKS</span>
          <span className="brand-copy">Ujwal Kumar Swain</span>
        </a>

        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </div>

        <a className="button button-small button-primary nav-cta" href={LINKS.resume} download>
          Resume <Download size={15} />
        </a>

        <button
          className="mobile-menu-button"
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <motion.div
          className="mobile-menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>
              {item} <ChevronRight size={16} />
            </a>
          ))}
          <a href={LINKS.resume} download onClick={() => setOpen(false)}>
            Download resume <Download size={16} />
          </a>
        </motion.div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section className="hero container" id="top">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="availability">
          <span />
          Open to backend & full-stack opportunities
        </div>
        <p className="hero-kicker">Backend-focused Full Stack Developer</p>
        <h1>
          Building products that stay
          <span> fast, secure, and scalable.</span>
        </h1>
        <p className="hero-description">
          I&apos;m <strong>Ujwal Kumar Swain.</strong> I build scalable backend systems, real-time applications,
          and AI-powered full-stack products.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View projects <ArrowDown size={17} />
          </a>
          <a className="button button-secondary" href={LINKS.resume} download>
            <Download size={17} /> Download resume
          </a>
        </div>
        <div className="hero-socials">
          <a href={LINKS.githubPrimary} target="_blank" rel="noreferrer">
            <Github size={17} /> GitHub
          </a>
          <a href={LINKS.linkedin}>
            <Linkedin size={17} /> LinkedIn
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-console glass-card"
        initial={{ opacity: 0, scale: 0.96, x: 24 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="console-top">
          <div className="console-dots"><span /><span /><span /></div>
          <span>system-profile.json</span>
          <Code2 size={15} />
        </div>
        <div className="console-body">
          <p><span className="syntax-key">const</span> <span className="syntax-name">developer</span> = {'{'}</p>
          <p className="indent"><span className="syntax-prop">focus</span>: <span className="syntax-value">&quot;Backend Engineering&quot;</span>,</p>
          <p className="indent"><span className="syntax-prop">core</span>: [</p>
          <p className="indent-two"><span className="syntax-value">&quot;Java&quot;</span>, <span className="syntax-value">&quot;Spring Boot&quot;</span>,</p>
          <p className="indent-two"><span className="syntax-value">&quot;Microservices&quot;</span>, <span className="syntax-value">&quot;System Design&quot;</span></p>
          <p className="indent">],</p>
          <p className="indent"><span className="syntax-prop">builds</span>: <span className="syntax-value">&quot;Reliable products&quot;</span>,</p>
          <p className="indent"><span className="syntax-prop">status</span>: <span className="syntax-value">&quot;Ready to contribute&quot;</span></p>
          <p>{'}'};</p>
        </div>
        <div className="console-metrics">
          <div><strong>6</strong><span>Featured builds</span></div>
          <div><strong>1200+</strong><span>DSA problems</span></div>
          <div><strong>2</strong><span>GitHub profiles</span></div>
        </div>
      </motion.div>
    </section>
  )
}

function About() {
  const highlights = [
    { icon: GraduationCap, title: 'Education', text: 'B.Tech in Information Technology at OUTR, Odisha' },
    { icon: Server, title: 'Primary focus', text: 'Backend architecture, APIs, security, and distributed systems' },
    { icon: Zap, title: 'Product mindset', text: 'From system design and data models to polished React interfaces' },
  ]
  return (
    <section className="section container" id="about">
      <SectionHeading label="About" title="Engineering depth, with a product perspective." />
      <div className="about-grid">
        <Reveal className="about-copy glass-card">
          <p>
            I am an Information Technology student at Odisha University of Technology and Research, focused on
            Java, Spring Boot, microservices, system design, and full-stack development.
          </p>
          <p>
            I enjoy turning complex requirements into dependable systems: secure APIs, real-time communication,
            thoughtful data models, and interfaces that make the underlying engineering easy to use.
          </p>
          <div className="about-note">
            <ShieldCheck size={19} />
            <span>Currently sharpening distributed systems, backend performance, and production-ready architecture.</span>
          </div>
        </Reveal>
        <div className="highlight-list">
          {highlights.map(({ icon: Icon, title, text }, index) => (
            <Reveal className="highlight-card glass-card" key={title} delay={index * 0.08}>
              <div className="icon-box"><Icon size={21} /></div>
              <div><span>{title}</span><p>{text}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section container" id="skills">
      <SectionHeading
        label="Technical toolkit"
        title="A stack built around dependable systems."
        description="Strong backend fundamentals, practical full-stack delivery, and the tools needed to ship."
      />
      <div className="skills-grid">
        {skillGroups.map(({ title, icon: Icon, skills }, index) => (
          <Reveal className="skill-card glass-card" key={title} delay={(index % 3) * 0.07}>
            <div className="skill-card-title">
              <div className="icon-box"><Icon size={20} /></div>
              <h3>{title}</h3>
            </div>
            <div className="skill-list">
              {skills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Certifications() {
  return (
    <section className="section container" id="certifications">
      <SectionHeading
        label="Learning roadmap"
        title="Certifications I’m working toward."
        description="A focused roadmap spanning networking, Python, Java full-stack development, and problem solving."
      />
      <div className="certifications-grid">
        {certifications.map((certification, index) => {
          const Icon = certification.category === 'Networking' ? Network : BookOpenCheck
          return (
            <Reveal
              className="certification-card glass-card"
              key={certification.title}
              delay={(index % 4) * 0.05}
            >
              <div className="certification-topline">
                <div className="icon-box"><Icon size={20} /></div>
                <span className="certification-status"><BadgeCheck size={13} /> Planned</span>
              </div>
              <span className="certification-category">{certification.category}</span>
              <h3>{certification.title}</h3>
              <p>{certification.subtitle}</p>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal className={`project-card glass-card ${project.featured ? 'project-featured' : ''}`} delay={(index % 2) * 0.08}>
      <div className="project-topline">
        <span className="project-number">0{index + 1}</span>
        {project.featured && <span className="featured-badge"><Sparkles size={13} /> Flagship build</span>}
      </div>
      <div>
        <p className="project-eyebrow">{project.eyebrow}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
      </div>
      <div className="tech-list">
        {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
      </div>
      <div className="project-actions">
        <a href={project.github} target={project.github !== '#' ? '_blank' : undefined} rel="noreferrer">
          <Github size={16} /> GitHub
        </a>
        {project.demo && <a href={project.demo}><ExternalLink size={16} /> Live demo</a>}
        {project.caseStudy && <a href={project.caseStudy}>Case study <ArrowRight size={16} /></a>}
      </div>
    </Reveal>
  )
}

function Projects() {
  return (
    <section className="section container" id="projects">
      <SectionHeading
        label="Selected work"
        title="Projects designed beyond the happy path."
        description="A selection of systems covering finance, real-time communication, collaboration, microservices, inventory, and NLP."
      />
      <div className="projects-grid">
        {projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
      </div>
      <Reveal className="github-strip glass-card">
        <div>
          <Github size={23} />
          <div>
            <strong>Work across two GitHub accounts</strong>
            <p>My earlier account remains available as an archive after I lost access to its recovery details.</p>
          </div>
        </div>
        <div className="github-strip-actions">
          <a href={LINKS.githubPrimary} target="_blank" rel="noreferrer">Primary profile <ExternalLink size={15} /></a>
          <a href={LINKS.githubArchive} target="_blank" rel="noreferrer">Earlier profile <ExternalLink size={15} /></a>
        </div>
      </Reveal>
    </section>
  )
}

function Achievements() {
  const achievements = [
    { icon: Trophy, value: '1498', title: 'Codeforces Specialist', copy: 'Strong competitive programming and problem-solving fundamentals.', href: LINKS.codeforces },
    { icon: Award, value: '1700+', title: 'LeetCode rating', copy: 'Consistent practice across data structures and algorithms.', href: LINKS.leetcode },
    { icon: CheckCircle2, value: '1200+', title: 'Problems solved', copy: 'A broad foundation spanning patterns, complexity, and implementation.', href: '#' },
  ]
  return (
    <section className="section container" id="achievements">
      <SectionHeading
        label="Coding profiles"
        title="Problem solving, measured in consistency."
        description="Competitive programming complements my product work with speed, precision, and strong fundamentals."
      />
      <div className="achievement-grid">
        {achievements.map(({ icon: Icon, value, title, copy, href }, index) => (
          <Reveal className="achievement-card glass-card" key={title} delay={index * 0.08}>
            <div className="achievement-icon"><Icon size={22} /></div>
            <strong>{value}</strong>
            <h3>{title}</h3>
            <p>{copy}</p>
            <a href={href}>View profile <ArrowRight size={15} /></a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function ResumeCTA() {
  return (
    <section className="section container">
      <Reveal className="resume-cta">
        <div className="resume-icon"><BriefcaseBusiness size={25} /></div>
        <div>
          <span className="eyebrow-text">Resume</span>
          <h2>Want the complete details?</h2>
          <p>Explore my education, technical experience, project work, and achievements in one place.</p>
        </div>
        <a className="button button-primary" href={LINKS.resume} download>
          Download resume <Download size={17} />
        </a>
      </Reveal>
    </section>
  )
}

function Contact() {
  const contacts = [
    { icon: Mail, label: 'Email', value: 'your.email@example.com', href: LINKS.email },
    { icon: Linkedin, label: 'LinkedIn', value: 'Connect professionally', href: LINKS.linkedin },
    { icon: Github, label: 'Primary GitHub', value: '@Ujwal-kumar-swain-2004', href: LINKS.githubPrimary },
    { icon: Github, label: 'Earlier GitHub', value: '@Ujwal-kumar-swain-2005', href: LINKS.githubArchive },
  ]
  return (
    <section className="section contact-section container" id="contact">
      <div className="contact-grid glass-card">
        <Reveal className="contact-copy">
          <div className="eyebrow"><span className="eyebrow-dot" />Contact</div>
          <h2>Let&apos;s build something that holds up in production.</h2>
          <p>
            I&apos;m open to backend and full-stack engineering opportunities where strong systems thinking and
            thoughtful product execution matter.
          </p>
          <a className="button button-primary" href={LINKS.email}>Start a conversation <ArrowRight size={17} /></a>
        </Reveal>
        <div className="contact-links">
          {contacts.map(({ icon: Icon, label, value, href }, index) => (
            <Reveal key={label} delay={index * 0.06}>
              <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <div className="icon-box"><Icon size={19} /></div>
                <div><span>{label}</span><strong>{value}</strong></div>
                <ArrowRight size={17} />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer container">
      <a className="brand" href="#top"><span>UKS</span><span className="brand-copy">Ujwal Kumar Swain</span></a>
      <p>Backend-focused full stack developer.</p>
      <a href="#top">Back to top <ArrowDown className="rotate-180" size={15} /></a>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <div className="page-grid" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Certifications />
        <Projects />
        <Achievements />
        <ResumeCTA />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
