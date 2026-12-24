import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { personal } from '../../data/portfolio';
import { NAV } from '../../data/navigation';
import { Icon, Logo, ResumeButton, SocialLinks, TypedTagline } from '../common';

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme') || 'light');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101014' : '#f4f3ef');
    try { localStorage.setItem('theme', theme); } catch { /* private mode */ }
  }, [theme]);
  return [theme, () => setTheme(t => (t === 'dark' ? 'light' : 'dark'))];
}

function ThemeToggle({ theme, onToggle }) {
  const dark = theme === 'dark';
  return (
    <button className="icon-btn theme-toggle" onClick={onToggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'}>
      <Icon name={dark ? 'sun' : 'moon'} />
    </button>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, toggleTheme] = useTheme();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close drawer on navigation
  useEffect(() => { setOpen(false); }, [pathname]);

  // Lock body scroll + close on Escape while drawer is open
  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Close drawer if resized up to desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 961px)');
    const fn = (e) => e.matches && setOpen(false);
    mq.addEventListener('change', fn);
    return () => mq.removeEventListener('change', fn);
  }, []);

  const linkClass = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`;

  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}`} aria-label="Main">
        <div className="nav-inner">
          <Link to="/" className="brand" aria-label="Home">
            <Logo size={32} className="brand-mark" />
            <div className="brand-text">
              <div className="brand-name">{personal.name}</div>
              <TypedTagline className="brand-role" />
            </div>
          </Link>

          {/* Desktop */}
          <div className="nav-links">
            {NAV.map(n => (
              <NavLink key={n.path} to={n.path} end={n.path === '/'} className={linkClass}>{n.label}</NavLink>
            ))}
            <div className="nav-sep" />
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <ResumeButton className="btn btn-ghost btn-sm" label="Resume" />
            <Link to="/contact" className="btn btn-primary btn-sm">Hire Me <Icon name="arrow-ur" /></Link>
          </div>

          {/* Mobile */}
          <div className="nav-mobile-actions">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <button className={`icon-btn burger${open ? ' open' : ''}`} onClick={() => setOpen(o => !o)}
              aria-label="Toggle menu" aria-expanded={open} aria-controls="mobile-drawer">
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      <div className={`drawer-overlay${open ? ' open' : ''}`} onClick={() => setOpen(false)} />
      <aside id="mobile-drawer" className={`drawer${open ? ' open' : ''}`} aria-label="Mobile navigation">
        {NAV.map(n => (
          <NavLink key={n.path} to={n.path} end={n.path === '/'} className={linkClass}>
            {n.label} <Icon name="chevron" />
          </NavLink>
        ))}
        <div className="drawer-foot">
          <ResumeButton className="btn btn-ghost btn-block" label="Download Resume" />
          <Link to="/contact" className="btn btn-primary btn-block">Hire Me <Icon name="arrow-ur" /></Link>
          <SocialLinks only={['github', 'linkedin', 'instagram', 'x', 'youtube']} className="socials drawer-socials" />
        </div>
      </aside>
    </>
  );
}
