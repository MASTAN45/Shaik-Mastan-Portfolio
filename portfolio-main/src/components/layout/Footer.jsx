import { Link } from 'react-router-dom';
import { personal } from '../../data/portfolio';
import { NAV } from '../../data/navigation';
import { Logo, SocialLinks, TypedTagline } from '../common';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand"><Logo size={34} /><div className="footer-name">{personal.name}</div></div>
            <TypedTagline className="footer-role" />
            <p>Java Full Stack Developer building secure, scalable applications with Spring Boot, Spring Security, Spring Data JPA, REST APIs, microservices, React and MySQL. Open to Software Engineer and Java Developer roles.</p>
            <SocialLinks />
          </div>

          <div>
            <h4>Pages</h4>
            <div className="footer-links">
              {NAV.map(n => <Link key={n.path} to={n.path}>{n.label}</Link>)}
            </div>
          </div>

          <div>
            <h4>Get in touch</h4>
            <div className="footer-links">
              <a href={`mailto:${personal.email}`}>{personal.email}</a>
              <a href={`tel:${personal.phone.replace(/\s+/g, '')}`}>{personal.phone}</a>
              <a href={personal.resume} target="_blank" rel="noreferrer">Resume / CV ↗</a>
              <span style={{ fontSize: '0.86rem' }}>{personal.location}</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {personal.fullName}. All rights reserved.</span>
          <span></span>
        </div>
      </div>
    </footer>
  );
}
