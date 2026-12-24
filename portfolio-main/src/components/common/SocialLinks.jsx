import { socials } from '../../data/portfolio';
import Icon from './Icon';

export default function SocialLinks({ only, className = 'socials' }) {
  const list = only ? socials.filter(s => only.includes(s.id)) : socials;
  return (
    <div className={className}>
      {list.map(s => (
        <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="social-btn" aria-label={s.label} title={s.label}>
          <Icon name={s.id} />
        </a>
      ))}
    </div>
  );
}
