import { personal } from '../../data/portfolio';
import { useTypewriter } from '../../hooks';

/** Cycles Software Engineer → Java Developer → Java Full Stack Developer, typewriter-style. */
export default function TypedTagline({ className = '' }) {
  const text = useTypewriter(personal.taglineParts, { typeSpeed: 65, deleteSpeed: 28, pause: 1800 });
  return (
    <div className={`typed-tagline ${className}`} aria-label={personal.tagline}>
      <span aria-hidden="true">{text}<span className="caret" /></span>
    </div>
  );
}
