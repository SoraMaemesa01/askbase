import { ArrowUpRight, BriefcaseBusiness, Check, Code2, ExternalLink, Github, Layers3, Mail, MapPin, Sparkles } from "lucide-react";
import { Link } from "wouter";

const projects = [
  {
    number: "01",
    title: "AskBase",
    subtitle: "Applied AI · Full-stack product",
    description: "An evidence-first knowledge assistant with cited answers, confidence signals, evaluation metrics, and a deployment-oriented architecture.",
    tags: ["React", "TypeScript", "tRPC", "RAG"],
    href: "https://github.com/SoraMaemesa01/askbase",
    featured: true,
  },
  {
    number: "02",
    title: "Hweva Tech website",
    subtitle: "Web design · Product presentation",
    description: "A professional digital product design and development website focused on clear positioning and useful navigation.",
    tags: ["Web", "Design", "UX"],
    href: "https://github.com/SoraMaemesa01/hweva-tech-website",
  },
  {
    number: "03",
    title: "Mastering Git",
    subtitle: "Developer foundations",
    description: "A practical learning repository for building stronger version-control habits and collaboration fundamentals.",
    tags: ["Git", "Workflow", "Learning"],
    href: "https://github.com/SoraMaemesa01/mastering_git",
  },
];

export default function Portfolio() {
  return (
    <div className="portfolio-page">
      <header className="portfolio-nav"><Link href="/portfolio" className="portfolio-wordmark"><span className="portfolio-mark"><Sparkles size={14} /></span> sora<span>.</span>dev</Link><nav><a href="#work">Work</a><a href="#approach">Approach</a><a href="#contact">Contact</a></nav><a className="portfolio-github" href="https://github.com/SoraMaemesa01" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a></header>
      <main>
        <section className="portfolio-hero"><div className="portfolio-hero-copy"><div className="portfolio-eyebrow"><span /> APPLIED AI · DATA · SOFTWARE</div><h1>Building useful software<br /><em>with evidence behind it.</em></h1><p>I’m Sora Maemesa01. I turn ideas into clear, testable products across applied AI, data, and full-stack engineering.</p><div className="portfolio-hero-actions"><a className="portfolio-primary" href="#work">Explore selected work <ArrowUpRight size={16} /></a><a className="portfolio-secondary" href="https://github.com/SoraMaemesa01" target="_blank" rel="noreferrer">View GitHub <Github size={16} /></a></div></div><div className="portfolio-signal-card"><div className="signal-orbit orbit-one" /><div className="signal-orbit orbit-two" /><div className="signal-core"><Code2 size={24} /><span>building</span><strong>in public</strong></div><div className="signal-label label-top">01 / clarity</div><div className="signal-label label-right">02 / evidence</div><div className="signal-label label-bottom">03 / iteration</div></div></section>

        <section className="portfolio-strip"><div><span className="strip-label">CURRENT FOCUS</span><strong>Production AI that shows its work.</strong></div><div><span className="strip-label">BASE</span><strong><MapPin size={14} /> Open to opportunities</strong></div><div><span className="strip-label">STACK</span><strong>Python · TypeScript · SQL</strong></div></section>

        <section id="work" className="portfolio-section"><div className="section-intro"><div><span className="portfolio-eyebrow"><span /> SELECTED WORK</span><h2>Projects with a point of view.</h2></div><p>Each project is built to make a capability visible: product judgment, reliable interfaces, or an honest approach to AI and data.</p></div><div className="project-list">{projects.map((project) => <article key={project.number} className={`project-card ${project.featured ? "featured" : ""}`}><div className="project-number">{project.number}</div><div className="project-body"><span className="project-subtitle">{project.subtitle}</span><h3>{project.title}</h3><p>{project.description}</p><div className="project-footer"><div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}><ExternalLink size={17} /></a></div></div>{project.featured && <div className="featured-badge"><Sparkles size={13} /> Featured</div>}</article>)}</div></section>

        <section id="approach" className="portfolio-section approach-section"><div className="section-intro"><div><span className="portfolio-eyebrow"><span /> HOW I WORK</span><h2>Simple principles.<br />Serious follow-through.</h2></div><p>I care about the part after the demo: clear boundaries, useful documentation, measurable quality, and an experience that another person can actually navigate.</p></div><div className="principles-grid"><div><span>01</span><h3>Make it understandable.</h3><p>Good software makes its structure, trade-offs, and next step legible to the person using or reviewing it.</p></div><div><span>02</span><h3>Measure what matters.</h3><p>For AI and data systems, I surface evidence, quality signals, and limitations instead of hiding behind impressive output.</p></div><div><span>03</span><h3>Keep improving.</h3><p>I prefer small feedback loops that turn a working first version into a more reliable product.</p></div></div></section>

        <section className="portfolio-toolkit"><div><span className="portfolio-eyebrow"><span /> TOOLKIT</span><h2>Tools I use to move<br />from idea to shipped.</h2></div><div className="toolkit-list"><div><Layers3 size={18} /><span><strong>AI + data</strong>RAG · embeddings · evaluation · pandas · SQL</span></div><div><Code2 size={18} /><span><strong>Software</strong>React · TypeScript · Python · Node.js · APIs</span></div><div><BriefcaseBusiness size={18} /><span><strong>Engineering</strong>Git · Docker · testing · documentation · security basics</span></div></div></section>

        <section id="contact" className="portfolio-contact"><div className="contact-stamp"><Mail size={20} /></div><div><span className="portfolio-eyebrow"><span /> LET’S TALK</span><h2>Have a useful problem<br />to work on?</h2><p>For opportunities, collaboration, or thoughtful feedback, the best first step is GitHub.</p></div><a className="portfolio-primary" href="https://github.com/SoraMaemesa01" target="_blank" rel="noreferrer">Connect on GitHub <ArrowUpRight size={16} /></a></section>
      </main>
      <footer className="portfolio-footer"><span>© 2026 Sora Maemesa01</span><span>Build clearly. Measure honestly. Ship useful software.</span><a href="https://github.com/SoraMaemesa01" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a></footer>
    </div>
  );
}
