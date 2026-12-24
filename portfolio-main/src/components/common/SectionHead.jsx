import Reveal from './Reveal';

/** Standard section heading: mono label + serif title + optional subtitle. */
export default function SectionHead({ label, title, sub, align = '', action }) {
  return (
    <Reveal className={`section-head ${align}`}>
      <div>
        {label && <div className="label">{label}</div>}
        <h2 className="section-title">{title}</h2>
        {sub && <p className="section-sub">{sub}</p>}
      </div>
      {action}
    </Reveal>
  );
}
