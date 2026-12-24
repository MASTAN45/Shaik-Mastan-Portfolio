import { experience } from '../../data/portfolio';
import { Icon, Reveal, SectionHead } from '../common';

/** Work & leadership experience — shared by Home and About. */
export default function Experience({ label = 'Experience', tint = false }) {
  return (
    <section className={`section ${tint ? 'tint' : 'white'}`}>
      <div className="container">
        <SectionHead
          label={label}
          title="Experience that shaped me"
          sub="Industry training at Matrimony.com, an engineering program with JPMorgan Chase, and leadership in one of the most active tech communities on campus."
        />
        {experience.map((job, i) => <JobCard key={job.company} job={job} delay={i * 0.05} />)}
      </div>
    </section>
  );
}

function JobCard({ job, delay }) {
  return (
    <Reveal className="card job" delay={delay} style={{ '--c': job.color }}>
      <div className="job-bar" />
      <div className="job-body">
        <div className="job-head">
          <div>
            <div className="job-role">{job.role}</div>
            <div className="job-company"><Icon name="briefcase" /> {job.company}</div>
            <div className="job-product">{job.product}</div>
          </div>
          <div className="job-meta">
            <span className="job-period">{job.period}</span>
            <span className="pill" style={{ '--c': job.color }}>{job.type}</span>
          </div>
        </div>

        <p className="job-summary">{job.summary}</p>
        <div className="tags">{job.stack.map(t => <span key={t} className="tag">{t}</span>)}</div>

        <div className="sub-label">Key contributions</div>
        <div className="grid-3">
          {job.highlights.map((h, i) => (
            <Reveal key={h.title} delay={0.06 * i} className="card hover topline highlight" style={{ '--c': job.color }}>
              <div className="icon-box"><Icon name={h.icon} /></div>
              <div className="card-title">{h.title}</div>
              <p className="card-text">{h.desc}</p>
              <div className="tags">{h.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
