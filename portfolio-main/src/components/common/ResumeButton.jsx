import { personal } from '../../data/portfolio';
import Icon from './Icon';

export default function ResumeButton({ className = 'btn btn-ghost', label = 'Resume' }) {
  return (
    <a href={personal.resume} target="_blank" rel="noreferrer" className={className}>
      <Icon name="download" /> {label}
    </a>
  );
}
