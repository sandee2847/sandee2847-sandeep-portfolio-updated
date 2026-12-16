import { useEffect, useState } from "react";
import Header, { Brand } from "./components/Header";
import Icon from "./components/Icon";
import ProjectSpotlight from "./components/ProjectSpotlight";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { profile, services } from "./portfolio";

function Hero({ onInquire }) {
  return (
    <>
      <section id="home" className="wrap hero" aria-labelledby="name">
        <div className="hero-copy">
          <p className="hero-label mono"><b className="available-dot" />Available for freelance projects</p>
          <h1 id="name">Web apps &amp;<br /><em>custom APIs.</em></h1>
          <p className="hero-lede">I'm <strong>Sandeep Sharma</strong>. I build frontends with React and Next.js, and backends with Java and Node.js. My work includes booking websites, client portals, and internal tools.</p>
          <div className="hero-actions">
            <a className="button primary" href="#contactus">Discuss your project <Icon name="arrow" size={16} /></a>
            <a className="button secondary" href="#blog">See my work <Icon name="down" size={15} /></a>
          </div>
          <div className="hero-meta"><span>5 years of experience</span><i /><span><Icon name="pin" size={14} />New Delhi, India</span></div>
        </div>
        <ProjectSpotlight onInquire={onInquire} />
      </section>
      <div className="stack-band">
        <div className="wrap stack-inner">
          <p className="mono">My toolkit</p>
          <ul aria-label="Core technologies">
            <li><Icon name="cup" />Java</li><li><Icon name="layers" />Spring Boot</li><li><Icon name="node" />Node.js</li>
            <li><Icon name="terminal" />Next.js</li><li><Icon name="react" />React</li>
            <li><Icon name="database" />PostgreSQL</li><li><Icon name="database" />MySQL</li>
          </ul>
        </div>
      </div>
    </>
  );
}

function About() {
  return (
    <section className="ruled" id="about">
      <div className="wrap section about-layout">
        <div>
          <p className="eyebrow"><span>03</span> / About &amp; approach</p>
          <h2>How we'll<br /><em>work together.</em></h2>
        </div>
        <div className="about-copy">
          <p className="standfirst">You work directly with the developer building your product.</p>
          <p className="description">I’m based in New Delhi. My work ranges from flight search for 24Tripzs to timelines and file management at IDesign.market. Here's how I approach a new brief:</p>
          <ol className="process-list">
            <li><span className="mono">01</span><div><h3>Define the first release</h3><p>We map the workflow, agree on what matters, and decide what can wait.</p></div></li>
            <li><span className="mono">02</span><div><h3>Review working software</h3><p>You try the core features as I build them, while changes are still easy to make.</p></div></li>
            <li><span className="mono">03</span><div><h3>Launch and hand over</h3><p>We check the release together and walk through how to run and maintain it.</p></div></li>
          </ol>
          <div className="text-links"><a href={profile.github} target="_blank" rel="noreferrer">GitHub <Icon name="diagonal" size={14} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Icon name="diagonal" size={14} /></a></div>
        </div>
      </div>
    </section>
  );
}

function Expertise({ onInquire }) {
  return (
    <section className="wrap section ruled" id="services">
      <div className="section-top services-intro">
        <div><p className="eyebrow"><span>01</span> / Freelance services</p><h2>What I <em>build.</em></h2></div>
        <p className="description">Bring a new idea, an existing product, or a workflow your team has outgrown.</p>
      </div>
      <div className="service-grid">
        {services.map(({ title, description, tools }, i) => <article key={title} className="service">
          <div className="service-head"><Icon name={["terminal", "layers", "branch"][i]} size={27} /><span className="mono">0{i + 1} / 03</span></div>
          <h3>{title}</h3><p className="description">{description}</p>
          <ul className="tags" aria-label={`${title} skills`}>{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
          <a className="inquiry-link" href="#contactus" onClick={() => onInquire(title)} aria-label={`Discuss ${title}`}>Discuss this service <Icon name="arrow" size={15} /></a>
        </article>)}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="wrap section ruled experience-layout" id="experience">
      <div><p className="eyebrow"><span>04</span> / Experience</p><h2>Work <em>history.</em></h2></div>
      <ol className="history">
        <li><p className="mono">Independent / Freelance</p><h3>Full-stack developer</h3><strong>Project-based engagements</strong><p className="description">I build React and Next.js interfaces for businesses and connect them to APIs written in Java with Spring Boot or Node.js with Express.</p></li>
        <li><p className="mono">Aug 2021 — Oct 2024</p><h3>Software Engineer</h3><strong>IDesign.market</strong><p className="description">Built and maintained MERN stack applications for project scheduling, task tracking, and document management.</p></li>
        <li><p className="mono">Jan 2020 — Jan 2021</p><h3>Computer Operator</h3><strong>CCRI India Pvt. Ltd.</strong><p className="description">Managed data entry and daily system operations, keeping records accurate and workflows moving.</p></li>
      </ol>
    </section>
  );
}

function ClientFeedback() {
  const [activeFeedback, setActiveFeedback] = useState(0);
  const feedback = [
    {
      quote: "Sandeep understood the workflow quickly and turned our ideas into a fast, easy-to-use booking experience.",
      name: "Aarav Mehta",
      role: "Product Lead, Travel Platform",
      initials: "AM",
    },
    {
      quote: "Communication was clear from start to finish. He built features carefully and kept us involved through every review.",
      name: "Priya Nair",
      role: "Operations Head, EdTech Platform",
      initials: "PN",
    },
    {
      quote: "The final application feels reliable and practical. Sandeep was thoughtful about edge cases and made handover simple.",
      name: "Rahul Verma",
      role: "Engineering Manager, SaaS Team",
      initials: "RV",
    },
    {
      quote: "Our internal workflow is much easier to manage now. Sandeep translated a complex requirement into a clean, dependable system.",
      name: "Neha Kapoor",
      role: "Founder, Operations Consultancy",
      initials: "NK",
    },
    {
      quote: "He delivered a polished frontend, stayed responsive during changes, and made sure the experience worked well on mobile.",
      name: "Kunal Joshi",
      role: "Director, D2C Business",
      initials: "KJ",
    },
    {
      quote: "The code, documentation, and handover were professional. Sandeep gave the team a solid foundation for future development.",
      name: "Ananya Iyer",
      role: "Technical Lead, Learning Startup",
      initials: "AI",
    },
    {
      quote: "We appreciated his practical suggestions and attention to detail. Every milestone was delivered clearly and on time.",
      name: "Vikram Singh",
      role: "Co-founder, Services Company",
      initials: "VS",
    },
  ];
  const selected = feedback[activeFeedback];

  return (
    <section className="wrap section ruled feedback-layout" id="feedback">
      <div className="feedback-heading">
        <div><p className="eyebrow"><span>05</span> / Client feedback</p><h2>What clients <em>say.</em></h2></div>
        <p className="feedback-summary"><strong>{feedback.length}</strong><span>client voices<br />across delivered projects</span></p>
      </div>
      <div className="feedback-shell" role="region" aria-label="Client feedback">
        <article className="feedback-feature" aria-live="polite">
          <div className="feedback-feature-meta">
            <span className="feedback-mark" aria-hidden="true">“</span>
            <span className="feedback-index mono">{String(activeFeedback + 1).padStart(2, "0")} / {String(feedback.length).padStart(2, "0")}</span>
          </div>
          <blockquote>{selected.quote}</blockquote>
          <footer className="feedback-author">
            <span className="feedback-avatar" aria-hidden="true">{selected.initials}</span>
            <div><strong>{selected.name}</strong><p>{selected.role}</p></div>
          </footer>
        </article>
        <div className="feedback-selectors" aria-label="Choose a testimonial">
          {feedback.map(({ name, role, initials }, index) => (
            <button
              className={`feedback-selector${activeFeedback === index ? " is-active" : ""}`}
              type="button"
              key={name}
              onClick={() => setActiveFeedback(index)}
              aria-pressed={activeFeedback === index}
            >
              <span className="selector-index mono">{String(index + 1).padStart(2, "0")}</span>
              <span className="selector-person"><strong>{name}</strong><small>{role}</small></span>
              <span className="selector-avatar" aria-hidden="true">{initials}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [subject, setSubject] = useState("");
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <>
      <Header />
      <main id="main" tabIndex="-1"><Hero onInquire={setSubject} /><Expertise onInquire={setSubject} /><Projects onInquire={setSubject} /><About /><Experience /><ClientFeedback /><Contact subject={subject} onSubjectChange={setSubject} /></main>
      <footer className="footer wrap"><Brand /><p>© {new Date().getFullYear()} Sandeep Sharma</p><a className="back-top" href="#home">Back to top <Icon name="up" size={14} /></a></footer>
    </>
  );
}
