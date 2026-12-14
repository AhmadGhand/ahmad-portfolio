import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowUpRight, Github, Linkedin, Mail, Download, Menu, X, Code2, Cpu, Database, Shield, ExternalLink, GraduationCap, ChevronRight} from 'lucide-react';
import './style.css';
import CaseStudy from './cases.jsx';

// Edit your links here. Leave a link empty until you have a public URL.
const profile = {
 email: 'ahmadghandourah04@gmail.com',
 github: 'https://github.com/AhmadGhand',
 linkedin: 'https://www.linkedin.com/in/ahmad-ghandoura-5485b8299/',
};
const projects = [
  {
    "num": "01",
    "name": "Misleading News Image–Caption Detection",
    "category": "AI · Deep Learning",
    "summary": "Investigated how training strategies affect detection of misleading image–caption pairs using frozen CLIP features.",
    "details": "Built a binary PyTorch classifier and compared label balancing, hard negatives, similarity balancing, partial balancing and loss correction across three seeds. Loss correction reached 67.00% macro-F1 and 0.7462 AUROC, recovering 2.21 percentage points over full similarity balancing without clearly outperforming the label-balanced baseline. A separate targeted ranking experiment recovered 48.0% of CLIP errors versus 45.2% with random selection at equal penalty budget. This detects image–caption mismatch, not general factual truth.",
    "tags": [
      "Python",
      "PyTorch",
      "CLIP",
      "Model evaluation"
    ],
    "status": "Fall 2026 · Individual research",
    "icon": "cpu",
    "featured": true
  },
  {
    "num": "02",
    "name": "Battery-Free Embedded AI",
    "category": "Embedded AI · Simulation",
    "summary": "Energy-aware task scheduling for batteryless TinyML devices.",
    "details": "Reviewed three journal publications and built a Python simulation comparing fixed and energy-aware inference scheduling under identical synthetic energy inputs. Evaluated 180 simulated days and 3,600 sensitivity runs. Mean completed tasks under variable weather increased from 23.13 to 41.33; under cloudy weather, from 0 to 27. When failed attempts consume no energy, both strategies achieve equal completion counts. Results are simulation-based, not hardware measurements.",
    "tags": [
      "Python",
      "NumPy",
      "TinyML",
      "Energy harvesting"
    ],
    "status": "Fall 2026 · Individual research",
    "icon": "cpu",
    "featured": false
  },
  {
    "num": "03",
    "name": "AI-Generated Fake Reviews & Consumer Trust",
    "category": "Research · Data Analytics",
    "summary": "A quantitative study of concern, skepticism and trust among adult online shoppers in Türkiye.",
    "details": "Contributed to literature review, research design, sampling, bilingual survey development and statistical analysis planning. The pilot included 15 eligible participants; Cronbach’s alpha was .791 for trust, .883 for concern and .555 for skepticism. The main study plan uses Spearman correlations, bootstrap confidence intervals and Holm adjustment. Pilot findings do not establish population-level relationships or causation.",
    "tags": [
      "Python",
      "Survey design",
      "Reliability analysis",
      "Statistics"
    ],
    "status": "Fall 2026 · Team research / pilot",
    "icon": "database",
    "featured": false
  },
  {
    "num": "04",
    "name": "Secure-Point",
    "category": "IoT · Android · Security",
    "summary": "Smart-home security integrating mobile monitoring, sensors and access control.",
    "details": "Collaborated on a team-built capstone integrating an Android application, ESP32, Firebase, NFC access and physical security sensors with alerts. The project combined mobile software, hardware and system integration.",
    "tags": [
      "Java",
      "Android",
      "ESP32",
      "Firebase",
      "NFC"
    ],
    "status": "Bachelor’s capstone · Team",
    "icon": "shield",
    "featured": false
  },
  {
    "num": "05",
    "name": "HarbourLine Maritime Software",
    "category": "Software · Maritime Operations",
    "summary": "Software supporting maritime service requests, customer support and vessel tracking.",
    "details": "During my software engineering internship, contributed to digital tools for maritime service operations, collaborating with cross-functional teams on operational workflows and secure software.",
    "tags": [
      "Software engineering",
      "Web development",
      "Vessel tracking"
    ],
    "status": "2024 · Internship",
    "icon": "database",
    "featured": false
  },
  {
    "num": "06",
    "name": "AI Book Assistant",
    "category": "AI · Document QA",
    "summary": "Prototype exploring question answering over books and documents.",
    "details": "Explored retrieval-based document question answering using PDF text extraction and embeddings. Presented as a prototype rather than a production service.",
    "tags": [
      "Python",
      "Embeddings",
      "RAG",
      "PDF"
    ],
    "status": "Prototype",
    "icon": "cpu",
    "featured": false
  }
];
const skills = [
 {name:'Programming & software',items:['Python','SQL','Java','C++','Kotlin','PHP','Laravel','HTML / CSS / JS','Git','Docker']},
 {name:'AI & data',items:['PyTorch','CLIP','NumPy','pandas','scikit-learn','SciPy','Data visualization','Statistical analysis','Excel']},
 {name:'Systems & development',items:['MySQL','SQLite','Firebase','Android','ESP32','API integration','Cybersecurity fundamentals']},
];
const Icon = ({type,size=23}) => type==='shield'?<Shield size={size}/>:type==='cpu'?<Cpu size={size}/>:type==='database'?<Database size={size}/>:<Code2 size={size}/>;
function App(){const [menu,setMenu]=useState(false);const [selected,setSelected]=useState(null);const nav=['About','Projects','Skills','Experience','Education','Contact'];return <>
<div className="glow glow-one"/><div className="glow glow-two"/>
<header className="topbar"><a href="#home" className="brand">AG<span className="brand-dot">.</span><span className="brand-sub">PORTFOLIO</span></a><nav className={menu?'nav open':'nav'}>{nav.map(n=><a key={n} href={'#'+n.toLowerCase()} onClick={()=>setMenu(false)}>{n}</a>)}</nav><div className="header-right"><a className="availability" href="#contact"><span className="pulse"/> Open to opportunities</a><button className="mobile-toggle" aria-label="Toggle menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div></header>
<main><section id="home" className="hero wrap"><div className="eyebrow"><span className="line"/> SOFTWARE ENGINEERING · ARTIFICIAL INTELLIGENCE</div><div className="hero-grid"><div><p className="hero-pre">Hello, I'm</p><h1>Ahmad<br/><span>Ghandoura.</span></h1><p className="hero-description">Computer Engineer & Master's student in Artificial Intelligence. I build practical digital experiences at the intersection of <strong>software, data, and intelligent systems.</strong></p><div className="actions"><a className="button primary" href="#projects">Explore my work <ArrowUpRight size={18}/></a><a className="button secondary" href="#contact">Get in touch <ChevronRight size={18}/></a></div><div className="hero-meta"><span><i/> Based in Istanbul, Türkiye</span><span><i/> Open to global opportunities</span></div></div><div className="hero-visual" aria-hidden="true"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="center-icon"><Code2 size={64} strokeWidth={1.3}/></div><span className="floating-label label-one">&lt; build /&gt;</span><span className="floating-label label-two">AI + SOFTWARE</span><span className="floating-label label-three">AI / DATA</span></div></div><div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span>↓</span></div></section>
<section id="about" className="section wrap about-section"><div className="section-heading"><span className="section-index">01 / ABOUT</span><h2>Engineering with <em>purpose.</em></h2></div><div className="about-grid"><p className="large-copy">I'm a Computer Engineering graduate pursuing a Master's in Artificial Intelligence at Bahçeşehir University.</p><div className="body-copy"><p>My interests span mobile development, AI, data analytics, and cybersecurity. I enjoy turning ideas into functional products, from evaluating multimodal learning models to simulating energy-aware embedded systems and developing operational software.</p><p>I'm especially interested in opportunities where technology can solve meaningful problems, and where I can continue learning alongside strong engineering teams.</p></div></div></section>
<section id="projects" className="section projects-section"><div className="wrap"><div className="section-heading row-heading"><div><span className="section-index">02 / SELECTED WORK</span><h2>Projects & <em>experiments.</em></h2></div><span className="subtle-note">Selected research, engineering and professional work.</span></div><div className="project-grid">{projects.map(p=><button className={'project-card '+(p.featured?'featured':'')} key={p.num} onClick={()=>setSelected(p)}><div className="card-top"><span>{p.num} / {p.category}</span><ArrowUpRight size={19}/></div><div className="project-art"><div className="art-ring"/><Icon type={p.icon} size={p.featured?72:52}/><span className="art-code">{p.num}</span></div><div className="card-bottom"><div className="project-title-row"><h3>{p.name}</h3><span className="status">{p.status}</span></div><p>{p.summary}</p><div className="tags">{p.tags.slice(0,5).map(t=><span key={t}>{t}</span>)}</div><span className="read-more">{Number(p.num)<=3?"Read technical case study":"View project details"} <ArrowUpRight size={15}/></span></div></button>)}</div></div></section>
<section id="skills" className="section wrap"><div className="section-heading"><span className="section-index">03 / TOOLKIT</span><h2>What I work <em>with.</em></h2></div><div className="skills-grid">{skills.map((s,i)=><div className="skill-panel" key={s.name}><div className="skill-number">0{i+1}</div><h3>{s.name}</h3><div className="skill-list">{s.items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div></section>
<section id="experience" className="section wrap"><div className="section-heading"><span className="section-index">04 / EXPERIENCE</span><h2>Professional <em>experience.</em></h2></div><div className="education-grid"><div className="timeline-item"><span className="timeline-year">FEB — AUG 2025</span><h4>Software Development Intern · Scramblebit</h4><p>Developed and maintained client information systems with Laravel and MySQL, built dashboards, designed relational databases and integrated payment APIs.</p></div><div className="timeline-item"><span className="timeline-year">JUN — SEP 2024</span><h4>Software Engineering Intern · HarbourLine Ltd.</h4><p>Contributed to maritime service requests, customer support and vessel tracking software, collaborating with cross-functional teams.</p></div></div></section><section id="education" className="section education-section"><div className="wrap"><div className="section-heading"><span className="section-index">05 / BACKGROUND</span><h2>Learning never <em>stops.</em></h2></div><div className="education-grid"><div><h3 className="minor-heading"><GraduationCap size={20}/> Education</h3><div className="timeline-item"><span className="timeline-year">2026 — Present</span><h4>Master's in Artificial Intelligence</h4><p>Bahçeşehir University · Istanbul, Türkiye</p><span className="small-label">In progress · Expected 2028</span></div><div className="timeline-item"><span className="timeline-year">2021 — 2025</span><h4>Bachelor's in Computer Engineering</h4><p>Bahçeşehir University · Istanbul, Türkiye</p></div></div><div><h3 className="minor-heading"><Shield size={20}/> Certifications</h3><div className="cert-item"><span>IBM</span><strong>Data Analyst Professional Certificate</strong></div><div className="cert-item"><span>GOOGLE</span><strong>Generative AI Leader</strong></div><div className="cert-item"><span>ISC2</span><strong>Certified in Cybersecurity (CC)</strong></div></div></div></div></section>
<section id="contact" className="section contact-section wrap"><span className="section-index">06 / CONTACT</span><h2>Let's build something<br/><em>meaningful.</em></h2><p>I'm open to internships, early-career roles and research collaborations in AI, data, software engineering and technology for humanitarian impact.</p><div className="contact-buttons">{profile.email?<a className="button primary" href={'mailto:'+profile.email}>Say hello <Mail size={18}/></a>:<span className="contact-placeholder">Contact via GitHub or LinkedIn</span>}{profile.resume&&<a className="button secondary" href={profile.resume} download>Download CV <Download size={18}/></a>}</div><div className="socials">{profile.github&&<a href={profile.github} target="_blank" rel="noreferrer"><Github size={19}/> GitHub <ArrowUpRight size={15}/></a>}{profile.linkedin&&<a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={19}/> LinkedIn <ArrowUpRight size={15}/></a>}</div></section></main>
<footer><div className="wrap footer-content"><span>AG<span className="brand-dot">.</span></span><p>Ahmad Ghandoura · Computer Engineer</p><a href="#home">Back to top ↑</a></div></footer>
{selected&&<div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="modal" role="dialog" aria-modal="true" aria-label={selected.name} onClick={e=>e.stopPropagation()}><button className="close-modal" onClick={()=>setSelected(null)} aria-label="Close"><X/></button><span className="section-index">PROJECT / {selected.num}</span><h2>{selected.name}</h2><p className="modal-category">{selected.category} · {selected.status}</p><p className="modal-desc">{selected.details}</p><CaseStudy project={selected}/><div className="tags">{selected.tags.map(t=><span key={t}>{t}</span>)}</div><div className="modal-links">{selected.github&&<a href={selected.github} target="_blank" rel="noreferrer">Source code <Github size={16}/></a>}{selected.demo&&<a href={selected.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={16}/></a>}</div></div></div>}
</>}
createRoot(document.getElementById('root')).render(<App/>);
