"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Download, Code2, BrainCircuit, Database, Cloud, Terminal, Layers3, Sparkles,
  ExternalLink, MapPin
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "PDF Chatmate",
    type: "GENERATIVE AI · RAG",
    description: "A document intelligence application for PDF summarization and context-aware question answering. Built around retrieval-augmented generation and a modular API backend.",
    stack: ["Python", "FastAPI", "ChromaDB", "Groq API", "Docker", "Jenkins", "AWS"],
    href: "https://github.com/AbhijeetSingh293/PDF-Chatmate.ai",
    accent: "coral",
    mark: "DOC / AI"
  },
  {
    number: "02",
    name: "Customer Support Agent",
    type: "AGENTIC AI · LANGGRAPH",
    description: "An AI support assistant that connects company policy and customer-operation data to deliver context-aware responses through authenticated APIs and tool-based workflows.",
    stack: ["Python", "FastAPI", "LangGraph", "LLMs", "RAG"],
    href: "https://github.com/AbhijeetSingh293/Customer-Support-Agent",
    accent: "blue",
    mark: "AGENT / 02"
  },
  {
    number: "03",
    name: "Customer Churn Prediction",
    type: "MACHINE LEARNING",
    description: "A machine learning project focused on customer churn prediction. Explore the source repository for the implementation, dataset and evaluation details.",
    stack: ["Python", "Machine Learning"],
    href: "https://github.com/AbhijeetSingh293/Customer-Churn-Prediction-System-",
    accent: "lime",
    mark: "DATA / ML"
  }
];

const skills = [
  { icon: Code2, title: "Languages", items: "Python · C++ · SQL" },
  { icon: BrainCircuit, title: "AI / ML", items: "Machine Learning · Deep Learning · NLP · Transformers · Scikit-learn" },
  { icon: Sparkles, title: "Generative AI", items: "LLMs · RAG · LangChain · LangGraph · MCP" },
  { icon: Layers3, title: "Web & Backend", items: "FastAPI · REST APIs · HTML · CSS · ASP.NET Web Forms" },
  { icon: Database, title: "Databases", items: "SQL Server · ChromaDB" },
  { icon: Cloud, title: "Tools & DevOps", items: "Git · GitHub · Docker · Jenkins · CI/CD · AWS" }
];

const links = {
  github: "https://github.com/AbhijeetSingh293",
  linkedin: "https://www.linkedin.com/in/abhijeet-singh49/",
  email: "mailto:abhijeetsingh15045@gmail.com"
};

function SectionLabel({ n, children }: { n: string; children: React.ReactNode }) {
  return <div className="section-label"><span>{n}</span><i />{children}</div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <motion.div className="reading-progress" style={{ scaleX }} />
      <header className={`topbar ${scrolled ? "topbar-solid" : ""}`}>
        <a href="#home" className="wordmark" onClick={closeMenu}>AKS<span>®</span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="nav-cta" href={links.email}>LET&apos;S TALK <ArrowUpRight size={14}/></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X/> : <Menu/>}
        </button>
      </header>

      <section className="hero" id="home">
        <div className="hero-noise" />
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-content">
          <motion.div className="eyebrow" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}>
            <span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES <span className="eyebrow-line"/>
          </motion.div>
          <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .28 }}>
            HELLO, I&apos;M ABHIJEET KUMAR SINGH
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 45 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .85, delay: .35, ease: [.2,.7,.2,1] }}>
            Building<br/><em>intelligence</em><br/>into reality<span className="orange-dot">.</span>
          </motion.h1>
          <motion.div className="hero-bottom" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .7 }}>
            <p>AI / ML ENGINEER <b>·</b> GENERATIVE AI DEVELOPER<br/>I build useful software at the intersection of machine learning, language models and backend engineering.</p>
            <a href="#work" className="round-link" aria-label="Explore selected work"><ArrowDown size={21}/></a>
          </motion.div>
        </div>
        <div className="hero-side-note">SCROLL TO EXPLORE <span>↓</span></div>
        <div className="hero-index"><span>01</span> / 05</div>
        <div className="hero-bottom-rule"/>
      </section>

      <section className="intro section-wrap" id="about">
        <SectionLabel n="01">A LITTLE ABOUT ME</SectionLabel>
        <div className="intro-grid">
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .4 }}>
            Curious by nature.<br/><span className="muted">Engineer by practice.</span>
          </motion.h2>
          <div className="intro-copy">
            <p className="lead">I&apos;m an AI &amp; ML undergraduate who enjoys turning complex ideas into practical software.</p>
            <p>My work spans Generative AI, retrieval-augmented generation, agentic workflows and Python backend development. I&apos;ve built LLM-powered applications and gained software development experience during my internship at Bihar State Power Transmission Company Limited.</p>
            <p>I care about building systems that are understandable, reliable and genuinely useful — not adding complexity for its own sake.</p>
            <a className="text-link" href="#experience">MORE ABOUT MY JOURNEY <ArrowUpRight size={16}/></a>
          </div>
        </div>
        <div className="stat-strip">
          <div><strong>AI<span>/</span>ML</strong><small>FOCUS AREA</small></div>
          <div><strong>RAG<span>+</span></strong><small>LLM APPLICATIONS</small></div>
          <div><strong>API<span>↗</span></strong><small>BACKEND ENGINEERING</small></div>
          <div><strong>2027</strong><small>GRADUATION</small></div>
        </div>
      </section>

      <section className="work-section section-wrap" id="work">
        <SectionLabel n="02">SELECTED WORK</SectionLabel>
        <div className="section-heading-row">
          <h2>Ideas made<br/><em>tangible.</em></h2>
          <p>A selection of projects exploring intelligent applications, automation and predictive systems.</p>
        </div>
        <div className="project-list">
          {projects.map((p, i) => (
            <motion.article className={`project-card ${p.accent}`} key={p.number}
              initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: .18 }} transition={{ duration: .6, delay: i * .08 }}>
              <div className="project-visual">
                <span className="visual-index">PROJECT / {p.number}</span>
                <div className="visual-art">
                  <div className="art-ring ring-a"/><div className="art-ring ring-b"/>
                  <div className="art-core"><span>{p.mark}</span><b>{p.number}</b></div>
                  <div className="art-cross cross-a"/><div className="art-cross cross-b"/>
                </div>
                <span className="visual-caption">INDEPENDENT BUILD <span>↗</span></span>
              </div>
              <div className="project-info">
                <div className="project-type">{p.type}</div>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <div className="tag-list">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
                <a className="project-link" href={p.href} target="_blank" rel="noreferrer">VIEW SOURCE CODE <ArrowUpRight size={17}/></a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="skills-section section-wrap" id="skills">
        <SectionLabel n="03">MY TOOLKIT</SectionLabel>
        <div className="section-heading-row">
          <h2>Tools for<br/><em>the curious.</em></h2>
          <p>A practical toolkit across AI, backend development, data and deployment.</p>
        </div>
        <div className="skills-grid">
          {skills.map((s, i) => {
            const Icon = s.icon;
            return <motion.div className="skill-card" key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }}>
              <Icon size={22} strokeWidth={1.4}/>
              <h3>{s.title}</h3><p>{s.items}</p><span className="skill-arrow">↗</span>
            </motion.div>;
          })}
        </div>
      </section>

      <section className="experience-section section-wrap" id="experience">
        <SectionLabel n="04">EXPERIENCE & EDUCATION</SectionLabel>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-date">JUNE — JULY 2026</div>
            <div className="timeline-main">
              <span className="timeline-type">PROFESSIONAL EXPERIENCE</span>
              <h3>Software Developer Intern</h3>
              <h4>BSPTCL — Bihar State Power Transmission Company Ltd.</h4>
              <p>Worked on a Vendor Approval &amp; Adoption Portal using ASP.NET Web Forms, SQL Server and C#. Built role-based access for vendors, chief engineers and administrators; developed a dynamic registration workflow with document uploads, validation and application status tracking.</p>
              <div className="tag-list"><span>ASP.NET Web Forms</span><span>SQL Server</span><span>C#</span><span>Role-based access</span></div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-date">2023 — 2027</div>
            <div className="timeline-main">
              <span className="timeline-type">EDUCATION</span>
              <h3>B.Tech — Computer Science Engineering</h3>
              <h4>Artificial Intelligence &amp; Machine Learning</h4>
              <p>Sikkim Manipal Institute of Technology, Sikkim. CGPA: 7.30 / 10.</p>
            </div>
          </div>
        </div>
        <div className="cert-row">
          <div><span>CERTIFICATION / 01</span><strong>PwC Advisory Launchpad Program</strong><small>PwC AC India · August 2026</small></div>
          <div><span>CERTIFICATION / 02</span><strong>Deloitte Data Analytics Job Simulation</strong><small>February 2026</small></div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-glow"/>
        <div className="section-wrap contact-inner">
          <SectionLabel n="05">HAVE A PROJECT IN MIND?</SectionLabel>
          <p className="contact-kicker">LET&apos;S BUILD SOMETHING MEANINGFUL</p>
          <h2>Good ideas<br/>deserve to <em>ship.</em></h2>
          <a className="contact-button" href={links.email}>GET IN TOUCH <ArrowUpRight size={18}/></a>
          <div className="contact-meta">
            <div><MapPin size={15}/> INDIA</div>
            <a href={links.email}><Mail size={15}/> ABHIJEETSINGH15045@GMAIL.COM</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <a href="#home" className="wordmark">AKS<span>®</span></a>
        <span>DESIGNED & BUILT BY ABHIJEET KUMAR SINGH</span>
        <div className="socials">
          <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a>
          <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a>
          <a href={links.email} aria-label="Email"><Mail size={17}/></a>
        </div>
        <span className="copyright">© 2026</span>
      </footer>
    </main>
  );
}
