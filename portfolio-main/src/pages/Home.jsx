import { Link } from 'react-router-dom';
import { personal, social, stats, projects, valueProps, achievements } from '../data/portfolio';
import { useCountUp, useInView, useTitle, useTypewriter } from '../hooks';
import Experience from '../components/sections/Experience';
import ProjectPreview from '../components/cards/ProjectPreview';
import AchievementCard from '../components/cards/AchievementCard';
import { CTA, Icon, ResumeButton, Reveal, SectionHead } from '../components/common';

export default function Home() {
  useTitle();
  const typed = useTypewriter(personal.roles);

  return (
    <div className="page">
      {/* ═══ HERO ═══ */}
      <section className="hero">
        <div className="grid-bg" />
        <div className="blob b1" />
        <div className="blob b2" />

        <div className="container">
          <div className="hero-grid">
            <div className="hero-left">
              {personal.available && (
                <div className="avail intro">
                  <span className="dot" /> OPEN TO OPPORTUNITIES
                </div>
              )}

              <div className="hero-hello intro" style={{ '--d': '0.05s' }}>Hello, I'm</div>
              <h1 className="hero-name intro" style={{ '--d': '0.1s' }}>
                {personal.firstName}<br />
                <span className="gradient-text">{personal.lastName}</span>
              </h1>

              <div className="typewriter intro" style={{ '--d': '0.2s' }} aria-label={personal.roles.join(', ')}>
                <span className="arrow">→ </span>{typed}<span className="caret" />
              </div>

              <p className="hero-summary intro" style={{ '--d': '0.28s' }}>{personal.summary}</p>

              <div className="btn-row intro" style={{ '--d': '0.36s' }}>
                <Link to="/projects" className="btn btn-primary">View My Projects <Icon name="arrow" /></Link>
                <Link to="/contact" className="btn btn-ghost">Contact Me</Link>
                <ResumeButton />
                <a href={social.github.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  <Icon name="github" /> GitHub
                </a>
              </div>

              <StatsBar />
            </div>

            <div className="intro" style={{ '--d': '0.25s' }}>
              <PhotoCard />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ VALUE PROPS ═══ */}
      <section className="section white">
        <div className="container">
          <SectionHead align="center" label="What I bring" title="What I bring to your engineering team" sub="Real-world training, production experience and a learning mindset — applied to every feature I ship." />
          <div className="grid-4">
            {valueProps.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08} className="card hover topline card-pad" style={{ '--c': v.color }}>
                <div className="icon-box"><Icon name={v.icon} /></div>
                <div className="card-title">{v.title}</div>
                <p className="card-text">{v.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ EXPERIENCE ═══ */}
      <Experience label="02 — Experience" tint />

      {/* ═══ FEATURED PROJECTS ═══ */}
      <section className="section white">
        <div className="container">
          <SectionHead
            align="split"
            label="03 — Featured Projects"
            title="Things I’ve built"
            action={<Link to="/projects" className="btn btn-ghost">All {projects.length} projects <Icon name="arrow" /></Link>}
          />
          <div className="grid-3">
            {projects.filter(p => p.featured).map((p, i) => <ProjectPreview key={p.id} p={p} delay={i * 0.08} />)}
          </div>
          <div className="btn-row center" style={{ marginTop: '2rem' }}>
            <Link to="/projects" className="btn btn-dark">Explore all projects <Icon name="arrow" /></Link>
          </div>
        </div>
      </section>

      {/* ═══ ACHIEVEMENTS TEASER ═══ */}
      <section className="section tint">
        <div className="container">
          <SectionHead
            align="split"
            label="04 — Recognition"
            title="Awards & achievements"
            action={<Link to="/about#achievements" className="btn btn-ghost">View all <Icon name="arrow" /></Link>}
          />
          <div className="grid-3">
            {achievements.slice(0, 3).map((a, i) => <AchievementCard key={a.title} a={a} delay={i * 0.08} />)}
          </div>
        </div>
      </section>

      <CTA title="Ready to build together?" />
    </div>
  );
}

function StatsBar() {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className="stats-bar intro" style={{ '--d': '0.45s' }}>
      {stats.map(s => <Stat key={s.label} s={s} start={inView} />)}
    </div>
  );
}

function Stat({ s, start }) {
  const value = useCountUp(s.value, { start, decimals: s.decimals });
  return (
    <div className="stat">
      <div className="stat-value">{value}{s.suffix}</div>
      <div className="stat-label">{s.label}</div>
      <div className="stat-note">{s.note}</div>
    </div>
  );
}

function PhotoCard() {
  return (
    <div className="photo-wrap">
      <div className="float-badge fb1">
        <div className="icon-box" style={{ '--c': '#ea580c' }}><Icon name="briefcase" /></div>
        <div><b>Matrimony.com</b><small>SWE Trainee · 2025</small></div>
      </div>
      <div className="float-badge fb2">
        <div className="icon-box" style={{ '--c': '#2563eb' }}><Icon name="code" /></div>
        <div><b>JPMorgan Chase &amp; Co.</b><small>SWE Program · 2024</small></div>
      </div>

      <div className="photo-card">
        <div className="photo-frame">
          <img src={personal.photo} alt={`Portrait of ${personal.name}`} width="720" height="720" />
        </div>
        <div className="photo-body">
          <div className="photo-name">{personal.name}</div>
          <div className="photo-role">Java Developer</div>
          <div className="tags" style={{ marginTop: '0.9rem' }}>
            {['Java', 'Spring Boot', 'React', 'MySQL'].map(t => <span key={t} className="tag">{t}</span>)}
          </div>
          <div className="photo-links">
            <a href={social.github.url} target="_blank" rel="noreferrer" className="btn btn-dark btn-sm"><Icon name="github" /> GitHub</a>
            <a href={social.linkedin.url} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm"><Icon name="linkedin" /> LinkedIn</a>
          </div>
        </div>
      </div>

      <div className="edu-strip">
        <Icon name="cap" />
        <div>
          <b>B.Tech — Computer Science & Engineering</b>
          <small>Kalasalingam University · CGPA 8.4</small>
        </div>
      </div>
    </div>
  );
}
