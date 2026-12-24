import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { projects, projectCategories, social } from '../data/portfolio';
import { useTitle } from '../hooks';
import { Banner, CTA, Icon, Reveal } from '../components/common';

export default function Projects() {
  useTitle('Projects');
  const [filter, setFilter] = useState('all');

  const counts = useMemo(() => Object.fromEntries(
    projectCategories.map(c => [c.id, c.id === 'all' ? projects.length : projects.filter(p => p.category === c.id).length])
  ), []);
  const list = filter === 'all' ? projects : projects.filter(p => p.category === filter);

  return (
    <div className="page">
      <Banner
        label="03 — Projects"
        title="Selected work."
        accent="Real problems, real code."
        lead="Three projects that show how I build — a live Java full-stack platform, a full-stack career-prep app and a Core Java system — with the problem behind each one and how I solved it."
      />

      <section className="section white flush">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Filter projects">
            {projectCategories.map(c => (
              <button key={c.id} role="tab" aria-selected={filter === c.id}
                className={`filter-btn${filter === c.id ? ' active' : ''}`} onClick={() => setFilter(c.id)}>
                {c.label} <span className="count">{counts[c.id]}</span>
              </button>
            ))}
          </div>

          <div className="proj-list" key={filter}>
            {list.map((p, i) => <ProjectCard key={p.id} p={p} delay={Math.min(i, 3) * 0.06} />)}
            {list.length === 0 && <div className="empty-state">No projects in this category yet.</div>}
          </div>

          <Reveal className="btn-row center" style={{ marginTop: '3rem' }}>
            <a href={social.github.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <Icon name="github" /> More on GitHub <Icon name="arrow-ur" />
            </a>
          </Reveal>
        </div>
      </section>

      <CTA title="Have a project in mind?" text="I build secure, full-stack applications with Java, Spring Boot and React. Let’s talk about what you need." />
    </div>
  );
}

function ProjectCard({ p, delay }) {
  return (
    <Reveal delay={delay} className="card hover proj-card" style={{ '--c': p.color }}>
      <Link to={`/projects/${p.id}`} className="thumb" aria-label={`${p.name} case study`}>
        <span className="thumb-num">Project {p.num}</span>
        <img src={p.image} alt="" loading="lazy" />
      </Link>
      <div className="body">
        <div className="proj-head">
          <span className="pill" style={{ '--c': p.color }}>{p.type}</span>
          <span className="status"><span className="dot" style={{ width: 6, height: 6 }} />{p.status}</span>
        </div>
        <h2>{p.name}</h2>
        <p className="tagline">{p.tagline}</p>
        <p className="overview">{p.overview}</p>

        <div className="metrics-mini">
          {p.impact.map(m => (
            <div key={m.label} className="metric-mini"><b>{m.metric}</b><span>{m.label}</span></div>
          ))}
        </div>

        <div className="tags" style={{ marginBottom: '1.6rem' }}>
          {p.stack.map(t => <span key={t} className="tag">{t}</span>)}
        </div>

        <div className="btn-row">
          <Link to={`/projects/${p.id}`} className="btn btn-dark">Read Case Study <Icon name="arrow" /></Link>
          <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-ghost"><Icon name="github" /> Source</a>
          {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-ghost"><Icon name="globe" /> Live</a>}
        </div>
      </div>
    </Reveal>
  );
}
