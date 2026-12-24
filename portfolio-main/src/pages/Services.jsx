import { services } from '../data/portfolio';
import { useTitle } from '../hooks';
import { Banner, CTA, Icon, Reveal, SectionHead } from '../components/common';

const PROCESS = [
  { n: '01', title: 'Discover',  text: 'We talk through your goals, audience and timeline so I understand exactly what you need.' },
  { n: '02', title: 'Plan',      text: 'I outline the scope, structure and design direction — and agree on milestones with you.' },
  { n: '03', title: 'Build',     text: 'I design and develop in small steps, sharing progress so you can give feedback early.' },
  { n: '04', title: 'Deliver',   text: 'Final polish, testing on every device and a clean handover — plus support after launch.' },
];

export default function Services() {
  useTitle('Services');

  return (
    <div className="page">
      <Banner
        label="Services"
        title="How I can help you"
        accent="build, secure and ship."
        lead="From a single REST API to a complete, deployed full-stack application — plus mentoring for developers who are just starting out. Here's what I offer."
      />

      <section className="section white">
        <div className="container">
          <div className="grid-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.08} className="card hover topline service-card" style={{ '--c': s.color }}>
                <span className="service-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="icon-box"><Icon name={s.icon} /></div>
                <div className="card-title">{s.title}</div>
                <p className="card-text">{s.desc}</p>
                <div className="tags">{s.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="container">
          <SectionHead align="center" label="Process" title="How we’ll work together" sub="A simple, transparent process that keeps you in the loop from first call to final delivery." />
          <div className="process">
            {PROCESS.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.08} className="card hover step" style={{ '--c': '#2563eb' }}>
                <span className="step-n">Step {p.n}</span>
                <b>{p.title}</b>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA title="Let’s work on something together." text="Tell me about your project — I usually reply within 24 hours." />
    </div>
  );
}
