import { Link, useParams } from 'react-router-dom';
import { projects, projectCategories } from '../data/portfolio';
import { useTitle } from '../hooks';
import { Icon, Reveal } from '../components/common';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { id } = useParams();
  const p = projects.find(x => x.id === id);
  useTitle(p ? p.name : 'Project not found');

  if (!p) return <NotFound message="That project doesn't exist (yet)." back={{ to: '/projects', label: 'All projects' }} />;

  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length];
  const category = projectCategories.find(c => c.id === p.category)?.label;

  return (
    <div className="page" style={{ '--c': p.color }} key={p.id}>
      {/* ── Hero ── */}
      <section className="banner">
        <div className="grid-bg" />
        <div className="container">
          <Link to="/projects" className="back-link intro"><Icon name="arrow-left" /> All projects</Link>
          <div className="detail-hero-visual">
            <div>
              <div className="proj-head intro" style={{ '--d': '0.05s' }}>
                <span className="pill" style={{ '--c': p.color }}>Case Study — Project {p.num}</span>
                <span className="mono" style={{ fontSize: '0.64rem', color: 'var(--ink4)' }}>{p.type} · {category}</span>
                <span className="status"><span className="dot" style={{ width: 6, height: 6 }} />{p.status}</span>
              </div>
              <h1 className="intro" style={{ '--d': '0.1s', maxWidth: 720 }}>{p.name}</h1>
              <p className="mono intro" style={{ '--d': '0.15s', fontSize: '0.82rem', color: p.color, marginBottom: '1.6rem' }}>{p.tagline}</p>
              <div className="btn-row intro" style={{ '--d': '0.2s' }}>
                {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary"><Icon name="globe" /> View Live</a>}
                <a href={p.github} target="_blank" rel="noreferrer" className={`btn ${p.live ? 'btn-ghost' : 'btn-primary'}`}>
                  <Icon name="github" /> View on GitHub
                </a>
              </div>
            </div>
            <div className="thumb-lg intro" style={{ '--d': '0.2s' }}>
              <img src={p.image} alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Impact metrics ── */}
      <section style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '2.5rem 0' }}>
        <div className="container">
          <Reveal className="metrics-grid">
            {p.impact.map(m => (
              <div key={m.label} className="metric">
                <b>{m.metric}</b>
                <div className="m-label">{m.label}</div>
                <div className="m-note">{m.note}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ── Body ── */}
      <section className="section tint flush">
        <div className="container">
          <div className="detail-layout">
            <div>
              <Block title="Overview"><p>{p.overview}</p></Block>

              <Block title="The Problem">
                <div className="callout problem"><Icon name="alert" /><p>{p.problem}</p></div>
              </Block>

              <Block title="My Solution">
                <div className="callout solution"><Icon name="bulb" /><p>{p.solution}</p></div>
              </Block>

              <Block title="Key Features">
                <div className="grid-2" style={{ gap: '0.6rem' }}>
                  {p.features.map(f => <div key={f} className="feature"><Icon name="check-circle" />{f}</div>)}
                </div>
              </Block>

              <Block title="Architecture">
                <div className="arch">
                  {p.architecture.map(a => (
                    <div key={a.layer} className="arch-row">
                      <span className="arch-layer">{a.layer}</span>
                      <span className="arch-tech">{a.tech}</span>
                      <span className="arch-desc">{a.desc}</span>
                    </div>
                  ))}
                </div>
              </Block>
            </div>

            <aside className="sidebar">
              <Reveal variant="from-right" className="card side-card">
                <div className="bar" />
                <div className="card-pad">
                  <div className="card-title" style={{ marginTop: 0, marginBottom: '1.2rem' }}>Project Details</div>
                  {[['Type', p.type], ['Category', category], ['Status', p.status], ['Project', `#${p.num} of ${projects.length}`]].map(([k, v]) => (
                    <div key={k} className="side-row"><span>{k}</span><span>{v}</span></div>
                  ))}
                  <div className="sub-label" style={{ margin: '0.4rem 0 0.7rem' }}>Tech stack</div>
                  <div className="tags" style={{ marginBottom: '1.4rem' }}>
                    {p.stack.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary btn-block"><Icon name="globe" /> View Live</a>}
                    <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-dark btn-block"><Icon name="github" /> View Source</a>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Next project ── */}
      <section className="next-strip">
        <div className="container">
          <div className="row">
            <div>
              <div className="k">NEXT PROJECT</div>
              <div className="n">{next.name}</div>
              <div className="t">{next.tagline}</div>
            </div>
            <Link to={`/projects/${next.id}`} className="btn btn-primary">Read Case Study <Icon name="arrow" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Block({ title, children }) {
  return (
    <Reveal className="block">
      <div className="block-head"><h3>{title}</h3></div>
      {children}
    </Reveal>
  );
}
