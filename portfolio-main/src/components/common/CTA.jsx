import { Link } from 'react-router-dom';
import Icon from './Icon';
import Reveal from './Reveal';

/** Dark call-to-action strip. */
export default function CTA({ title = 'Let’s build something great together.', text, children }) {
  return (
    <section className="cta">
      <Reveal className="container">
        <h2>{title}</h2>
        <p>{text ?? 'I’m open to full-time roles, internships and freelance projects. If you have an idea or an opening, I’d love to hear about it.'}</p>
        <div className="btn-row center">
          {children ?? (
            <>
              <Link to="/contact" className="btn btn-primary">Get in touch <Icon name="arrow" /></Link>
              <Link to="/projects" className="btn btn-on-dark">See my work</Link>
            </>
          )}
        </div>
      </Reveal>
    </section>
  );
}
