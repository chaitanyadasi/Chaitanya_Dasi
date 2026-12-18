import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowUpRight, Download, Menu, X, Instagram, Youtube, Mail, Music2, Guitar, Piano, Mic2, AudioLines, MapPin } from 'lucide-react';

const projects = [
  { n: '01', type: 'MUSIC PRODUCTION', title: 'Studio composition & arrangement', desc: 'Original compositions, multi-track arrangements, rhythm programming and recording collaborations.', tags: ['Composition', 'Arrangement', 'Production'], visual: 'studio' },
  { n: '02', type: 'LIVE PERFORMANCE', title: 'Guitar, violin & ensemble', desc: 'Live musical experiences shaped by instrumental expression, collaboration and stage craft.', tags: ['Electric Guitar', 'Violin', 'Ensemble'], visual: 'stage' },
  { n: '03', type: 'MUSIC EDUCATION', title: 'Building confident young musicians', desc: 'Structured lessons, rehearsals and student performances that turn musical curiosity into confidence.', tags: ['Teaching', 'Choir', 'Performance'], visual: 'class' },
];
const services = [
  ['01', 'Instrumental Training', 'Practical Guitar and Electronic Keyboard instruction, from foundational technique to confident performance.'],
  ['02', 'Vocal & Choir Development', 'Vocal foundations, pitch and rhythm development, group singing, harmony and choir rehearsals.'],
  ['03', 'Music Theory & Curriculum', 'Western music theory, notation, scales, chords, rhythm and age-appropriate lesson planning.'],
  ['04', 'Composition & Production', 'Music composition, arrangement, rhythm programming, studio recording and basic audio mixing.'],
  ['05', 'CCA & Event Coordination', 'Musical ensembles, cultural programmes, assemblies, annual days and student stage management.'],
];
const experience = [
  ['2025 — PRESENT', 'Ambitus World School', 'Music Teacher', 'Western music classes, guitar and keyboard instruction, student rehearsals, assemblies and cultural performances.'],
  ['2025', 'Everest & SoundDockk Studios', 'Music Composer', 'Composition, arrangement, rhythm programming, recording and digital audio production.'],
  ['2023 — 2024', 'Rao’s & Innovious International School', 'Music Teacher', 'Music education across campuses, Grades 1–8, choir training, instrumental instruction and school events.'],
  ['2021 — 2023', 'Pranav International School', 'Music Teacher', 'Foundational Western music, instrumental and vocal training, lesson planning and student performances.'],
];

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: .75, delay, ease: [.25,.1,.25,1] }}>{children}</motion.div>;
}
function ContactButton() { return <motion.a href="mailto:dasichaitanya7@gmail.com" className="contact-pill" whileHover={{ scale: 1.045 }} whileTap={{ scale: .97 }}>LET’S TALK <ArrowUpRight size={17}/></motion.a>; }
function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const move = (e: React.MouseEvent<HTMLDivElement>) => { const r = e.currentTarget.getBoundingClientRect(); setTilt({ x: ((e.clientY-r.top)/r.height-.5)*-7, y: ((e.clientX-r.left)/r.width-.5)*8 }); };
  return <motion.div ref={ref} className="portrait-shell" initial={{ opacity: 0, y: 36, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, delay: .45 }} onMouseMove={move} onMouseLeave={() => setTilt({x:0,y:0})} style={{ transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
    <div className="portrait-glow"/><img src="/assets/chaitanya-portrait.png" alt="Portrait of Chaitanya Dasi"/><span className="portrait-caption">MUSIC · MOVEMENT · MEANING</span>
  </motion.div>;
}
function Marquee() {
  const images = [
    'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=900&q=80',
  ];
  const { scrollY } = useScroll();
  const x1 = useTransform(scrollY, [0, 1800], [0, -420]);
  const x2 = useTransform(scrollY, [0, 1800], [-260, 180]);
  return <section className="marquee-section"><div className="marquee-label">A FEW FRAMES FROM MY WORLD <span>✳</span></div><motion.div className="marquee-track" style={{ x: x1 }}>{[...images,...images,...images].map((src,i)=><img key={i} src={src} loading="lazy" alt="Music and creative work"/>)}</motion.div><motion.div className="marquee-track second" style={{ x: x2 }}>{[...images].reverse().concat([...images].reverse(),[...images].reverse()).map((src,i)=><img key={i} src={src} loading="lazy" alt="Music and performance"/>)}</motion.div></section>;
}
function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const scale = useTransform(scrollYProgress, [0,1], [1, 1 - (projects.length - 1 - index) * .035]);
  const smoothScale = useSpring(scale, { stiffness: 100, damping: 22 });
  return <div ref={ref} className="project-sticky" style={{ top: `calc(7rem + ${index*22}px)` }}><motion.article className="project-card" style={{ scale: smoothScale }}>
    <div className="project-top"><span className="project-number">{project.n}</span><div className="project-title"><small>{project.type}</small><h3>{project.title}</h3><p>{project.desc}</p><div className="tags">{project.tags.map(t=><span key={t}>{t}</span>)}</div></div><span className="project-link">FEATURED WORK <ArrowUpRight size={17}/></span></div>
    <div className={`project-visual ${project.visual}`}><div className="visual-orbit"><Music2 size={42}/><span>{project.visual === 'studio' ? 'SOUND / DESIGN' : project.visual === 'stage' ? 'LIVE / ENERGY' : 'LEARN / CREATE'}</span></div><div className="visual-side"><span>CHAPTER {project.n}</span><strong>{project.visual === 'studio' ? 'SOUND\nIN MOTION' : project.visual === 'stage' ? 'FEEL THE\nFREQUENCY' : 'GROW\nTHROUGH MUSIC'}</strong><div className="equalizer">{Array.from({length:22},(_,i)=><i key={i} style={{'--h':`${18+(i*17)%66}px`} as React.CSSProperties}/>)}</div></div></div>
  </article></div>;
}
export default function App() {
  const [menuOpen,setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress,{stiffness:100,damping:30});
  const nav = [['About','#about'],['Expertise','#services'],['Journey','#journey'],['Contact','#contact']];
  return <main className="page-wrap">
    <motion.div className="scroll-progress" style={{scaleX:progress}}/>
    <section className="hero" id="home">
      <nav className="navbar"><a className="brand" href="#home">CD<span>®</span></a><div className="desktop-nav">{nav.map(([n,h])=><a key={n} href={h}>{n}</a>)}</div><button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button></nav>
      {menuOpen&&<div className="mobile-menu">{nav.map(([n,h])=><a key={n} href={h} onClick={()=>setMenuOpen(false)}>{n}</a>)}</div>}
      <div className="hero-copy"><Reveal><p className="eyebrow">MUSIC EDUCATOR <span>✳</span> COMPOSER <span>✳</span> PERFORMER</p></Reveal><div className="hero-heading-wrap"><motion.h1 className="hero-heading" initial={{opacity:0,y:50}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:.12}}>CHAITANYA</motion.h1></div><motion.div className="hero-bottom" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:.35,duration:.8}}><p>Educating minds through music.<br/>Creating experiences through sound.</p><ContactButton/></motion.div></div>
      <Portrait/><div className="hero-index">HYDERABAD, INDIA<br/>17° 29&apos; N / 78° 29&apos; E</div><div className="hero-scroll">SCROLL TO EXPLORE <span>↓</span></div>
    </section>
    <Marquee/>
    <section className="about section-pad" id="about"><div className="about-deco deco-one">♪</div><div className="about-deco deco-two">♫</div><Reveal><p className="eyebrow">01 / THE PERSON BEHIND THE MUSIC</p><h2 className="hero-heading section-heading">ABOUT ME</h2></Reveal><Reveal delay={.12}><p className="about-text">I’m Chaitanya, a music educator and composer with <em>5+ years of experience</em> helping students discover their musical voice. My work moves between the classroom, the studio and the stage, bringing together instrumental training, vocal development, music theory and creative production.</p></Reveal><Reveal delay={.2}><div className="about-foot"><span>TEACHING WITH PURPOSE. CREATING WITH FEELING.</span><a href="/assets/chaitanya-resume.pdf" download>DOWNLOAD RESUME <Download size={16}/></a></div></Reveal></section>
    <section className="services" id="services"><div className="services-head"><Reveal><p className="eyebrow dark-eyebrow">02 / WHAT I BRING</p><h2>SERVICES</h2></Reveal><p className="services-intro">A considered mix of education, musicianship and creative production.</p></div><div className="service-list">{services.map(([n,title,desc],i)=><Reveal key={n} delay={i*.07}><article className="service-row"><span className="service-num">{n}</span><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight className="service-arrow"/></article></Reveal>)}</div></section>
    <section className="projects" id="projects"><div className="projects-heading"><Reveal><p className="eyebrow">03 / SELECTED PRACTICE</p><h2 className="hero-heading">SELECTED<br/>WORK<span>✳</span></h2></Reveal><p>Different spaces. One constant: a belief in the power of music to move people.</p></div><div className="project-stack">{projects.map((p,i)=><ProjectCard key={p.n} project={p} index={i}/>)}</div></section>
    <section className="journey section-pad" id="journey"><Reveal><p className="eyebrow">04 / THE JOURNEY</p><h2 className="hero-heading section-heading">EXPERIENCE</h2></Reveal><div className="timeline">{experience.map(([date,place,role,desc],i)=><Reveal key={place} delay={i*.08}><article className="timeline-row"><span className="timeline-date">{date}</span><div><h3>{place}</h3><b>{role}</b><p>{desc}</p></div><span className="timeline-index">0{i+1}</span></article></Reveal>)}</div></section>
    <section className="skills-band"><div className="skills-title">THE INSTRUMENTS <span>✳</span></div><div className="skill-chips"><span><Guitar/> GUITAR</span><span><Piano/> KEYBOARD</span><span><Mic2/> VOCALS</span><span><AudioLines/> MUSIC THEORY</span><span><Music2/> COMPOSITION</span></div></section>
    <footer className="footer" id="contact"><Reveal><p className="eyebrow">05 / HAVE A PROJECT OR AN OPPORTUNITY?</p><h2>LET’S MAKE<br/><span>IT RESONATE.</span></h2><ContactButton/></Reveal><div className="footer-bottom"><a className="brand" href="#home">CD<span>®</span></a><div className="footer-contact"><a href="mailto:dasichaitanya7@gmail.com"><Mail size={15}/> EMAIL</a><a href="tel:+917097085564">+91 70970 85564</a></div><span className="copyright">© 2026 CHAITANYA DASI</span></div></footer>
  </main>;
}
