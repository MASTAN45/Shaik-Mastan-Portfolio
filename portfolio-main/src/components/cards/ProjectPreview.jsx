import { Link } from 'react-router-dom';
import { Icon, Reveal } from '../common';

/** Compact project card for the Home page's featured-projects grid. */
export default function ProjectPreview({ p, delay = 0 }) {
  return (
    <Reveal delay={delay} className="card hover proj-preview" style={{ '--c': p.color }}>
      <Link to={`/projects/${p.id}`} className="thumb" aria-label={`${p.name} case study`}>
        <span className="thumb-num">Project {p.num}</span>
        <img src={p.image} alt="" loading="lazy" />
      </Link>
      <div className="body">
        <div className="proj-meta">
          <span className="label plain">{p.type}</span>
          <span className="status"><span className="dot" style={{ width: 5, height: 5 }} />{p.status}</span>
        </div>
        <h3 className="proj-name">{p.name}</h3>
        <p className="proj-tagline">{p.tagline}</p>
        <div className="tags">
          {p.stack.slice(0, 4).map(t => <span key={t} className="tag">{t}</span>)}
          {p.stack.length > 4 && <span className="tag">+{p.stack.length - 4}</span>}
        </div>
        <div className="proj-actions">
          <Link to={`/projects/${p.id}`} className="btn btn-dark btn-sm">Case Study <Icon name="arrow" /></Link>
          <a href={p.live || p.github} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm square"
            aria-label={p.live ? 'Live demo' : 'Source code'} title={p.live ? 'Live demo' : 'Source code'}>
            <Icon name={p.live ? 'external' : 'github'} />
          </a>
        </div>
      </div>
    </Reveal>
  );
}
