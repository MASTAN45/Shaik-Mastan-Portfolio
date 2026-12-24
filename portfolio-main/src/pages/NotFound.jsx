import { Link } from 'react-router-dom';
import { useTitle } from '../hooks';
import { Icon } from '../components/common';

export default function NotFound({ message = "The page you're looking for doesn't exist or has moved.", back = { to: '/', label: 'Back to home' } }) {
  useTitle('Page not found');
  return (
    <div className="page">
      <section className="notfound">
        <div>
          <div className="big gradient-text">404</div>
          <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', margin: '0.6rem 0 0.8rem' }}>Lost in the code.</h1>
          <p style={{ color: 'var(--ink3)', marginBottom: '2rem' }}>{message}</p>
          <div className="btn-row center">
            <Link to={back.to} className="btn btn-primary"><Icon name="arrow-left" /> {back.label}</Link>
            <Link to="/contact" className="btn btn-ghost">Contact me</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
