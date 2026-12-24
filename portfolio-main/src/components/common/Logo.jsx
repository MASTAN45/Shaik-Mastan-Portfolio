import { personal } from '../../data/portfolio';

/** Brand mark: "MS" monogram with a blinking terminal cursor. Same artwork as /favicon.svg. */
export default function Logo({ size = 38, className = '' }) {
  return (
    <svg className={`logo ${className}`} viewBox="0 0 64 64" width={size} height={size} role="img" aria-label={`${personal.name} logo`}>
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2563eb" />
          <stop offset="0.55" stopColor="#7c3aed" />
          <stop offset="1" stopColor="#db2777" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#logo-g)" />
      <g transform="translate(1.5 -2.5)" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 45 V19 L20 32 L29 19 V45" />
        <path d="M49.5 23.5 C48.6 20.6 46.2 19 43 19 C39 19 36.5 21.3 36.5 24.7 C36.5 32 49.8 30 49.8 38.6 C49.8 42.6 46.8 45 42.8 45 C39.6 45 37 43.4 36 40.6" />
      </g>
      <rect className="logo-cursor" x="12.5" y="49" width="11" height="3.6" rx="1.8" fill="#fbbf24" />
    </svg>
  );
}
