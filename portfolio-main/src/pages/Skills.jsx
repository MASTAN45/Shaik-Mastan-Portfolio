import { Link } from 'react-router-dom';
import { skillGroups, proficiency, learning } from '../data/portfolio';
import { useInView, useCountUp, useTitle } from '../hooks';
import { Banner, Icon, Reveal, SectionHead } from '../components/common';

export default function Skills() {
  useTitle('Skills');

  return (
    <div className="page">
      <Banner
        label="04 — Skills"
        title="My technical toolkit,"
        accent="from backend to browser."
        lead="The languages, frameworks and tools I use to ship production software, grouped by where they fit in the stack and rated by how confident I am with each."
      />

      <section className="section white">
        <div className="container">
          <div className="grid-4">
            {skillGroups.map((g, i) => (
              <Reveal key={g.label} delay={(i % 4) * 0.07} className="card hover topline card-pad skill-card" style={{ '--c': g.color }}>
                <div className="skill-head">
                  <div className="icon-box"><Icon name={g.icon} /></div>
                  <h3>{g.label}</h3>
                </div>
                <div className="tags">{g.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="container">
          <SectionHead label="Proficiency" title="How I’d rate myself" sub="Self-assessed confidence, based on what I’ve actually built and shipped." />
          <div className="grid-2">
            {proficiency.map((r, i) => <ProfBar key={r.skill} r={r} delay={(i % 2) * 0.08} />)}
          </div>
        </div>
      </section>

      <section className="section white flush">
        <div className="container narrow">
          <SectionHead align="center" label="Levelling up" title="Next on my roadmap: DevOps & Cloud" sub="I already containerise and deploy my apps. Now I’m building the skills to run them at scale." />
          <div className="grid-3" style={{ marginBottom: '2.8rem' }}>
            {learning.map((l, i) => (
              <Reveal key={l.label} delay={i * 0.08} className="card hover card-pad learn-card" style={{ '--c': ['#2563eb', '#7c3aed', '#059669'][i] }}>
                <div className="icon-box"><Icon name={l.icon} /></div>
                <b>{l.label}</b>
                <small>{l.note}</small>
              </Reveal>
            ))}
          </div>
          <Reveal className="btn-row center">
            <Link to="/projects" className="btn btn-primary">See them in action <Icon name="arrow" /></Link>
            <Link to="/contact" className="btn btn-ghost">Get in touch</Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function ProfBar({ r, delay }) {
  const [ref, inView] = useInView();
  const pct = useCountUp(r.pct, { start: inView, duration: 1400 });
  return (
    <div ref={ref} className={`card hover prof reveal${inView ? ' in' : ''}`} style={{ '--d': `${delay}s`, '--c': '#2563eb' }}>
      <div className="prof-top"><b>{r.skill}</b><span>{pct}%</span></div>
      <div className="prof-track">
        <div className="prof-fill" style={{ width: inView ? `${r.pct}%` : 0 }} />
      </div>
      <div className="prof-note">{r.note}</div>
    </div>
  );
}
