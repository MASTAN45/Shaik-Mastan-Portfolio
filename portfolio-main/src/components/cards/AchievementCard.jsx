import { Icon, Reveal } from '../common';

/** Award / publication card used on Home and About. */
export default function AchievementCard({ a, delay = 0 }) {
  return (
    <Reveal delay={delay} className="card hover ach-card" style={{ '--c': a.color }}>
      <div className="ach-img">
        {a.image
          ? <img src={a.image} alt={a.title} loading="lazy" />
          : <div className="ach-placeholder"><Icon name={a.icon || 'award'} /></div>}
        <span className="ach-badge"><Icon name="award" /> {a.badge}</span>
      </div>
      <div className="ach-body">
        <div className="ach-title">{a.title}</div>
        <div className="ach-issuer">{a.issuer}</div>
        <p>{a.desc}</p>
        {a.link && (
          <a href={a.link} target="_blank" rel="noreferrer" className="ach-link">{a.linkLabel || 'View on LinkedIn'} <Icon name="arrow-ur" /></a>
        )}
      </div>
    </Reveal>
  );
}
