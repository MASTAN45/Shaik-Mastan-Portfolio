import { useState } from 'react';
import { personal, social } from '../data/portfolio';
import { useTitle } from '../hooks';
import { Banner, Icon, ResumeButton, Reveal, SocialLinks } from '../components/common';

export default function Contact() {
  useTitle('Contact');
  const [copied, setCopied] = useState(null);

  const copy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    } catch { /* clipboard blocked — ignore */ }
  };

  return (
    <div className="page">
      <Banner
        label="Contact"
        title="Let’s start a conversation."
        accent="I’d love to hear from you."
        lead="Whether it's a job opportunity, a freelance project or just a hello — send a message below or reach me directly. I reply to every genuine message."
      />

      <section className="section white">
        <div className="container">
          <div className="contact-grid">
            {/* Left: form + channels */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
              <div>
                <Reveal><h2 className="section-title" style={{ fontSize: '1.7rem', marginBottom: '1.2rem' }}>Send me a message</h2></Reveal>
                <Reveal delay={0.05}><ContactForm /></Reveal>
              </div>

              <div>
                <Reveal><h2 className="section-title" style={{ fontSize: '1.7rem', marginBottom: '1.2rem' }}>Direct channels</h2></Reveal>
                <div className="grid-2" style={{ gap: '1rem' }}>
                  <Reveal className="card tinted channel" style={{ '--c': 'var(--blue)' }}>
                    <div>
                      <div className="channel-k"><Icon name="mail" /> Email</div>
                      <div className="channel-v">{personal.email}</div>
                    </div>
                    <div className="channel-actions">
                      <a href={`mailto:${personal.email}`} className="btn btn-primary btn-sm">Email me</a>
                      <button onClick={() => copy(personal.email, 'email')} className="btn btn-ghost btn-sm">
                        <Icon name={copied === 'email' ? 'check' : 'copy'} /> {copied === 'email' ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                  </Reveal>

                  <Reveal delay={0.06} className="card tinted channel" style={{ '--c': 'var(--green)' }}>
                    <div>
                      <div className="channel-k"><Icon name="call" /> Phone</div>
                      <div className="channel-v">{personal.phone}</div>
                    </div>
                    <div className="channel-actions">
                      <a href={`tel:${personal.phone.replace(/\s+/g, '')}`} className="btn btn-primary btn-sm">Call me</a>
                      <button onClick={() => copy(personal.phone, 'phone')} className="btn btn-ghost btn-sm">
                        <Icon name={copied === 'phone' ? 'check' : 'copy'} /> {copied === 'phone' ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                  </Reveal>

                  <Reveal as="a" delay={0.1} href={social.linkedin.url} target="_blank" rel="noreferrer"
                    className="card hover tinted channel" style={{ '--c': '#0a66c2' }}>
                    <div>
                      <div className="channel-k"><Icon name="linkedin" /> LinkedIn</div>
                      <div className="channel-v">{social.linkedin.handle}</div>
                    </div>
                    <span className="go">Connect on LinkedIn <Icon name="arrow-ur" /></span>
                  </Reveal>

                  <Reveal as="a" delay={0.14} href={social.github.url} target="_blank" rel="noreferrer"
                    className="card hover tinted channel" style={{ '--c': 'var(--ink)' }}>
                    <div>
                      <div className="channel-k"><Icon name="github" /> GitHub</div>
                      <div className="channel-v">{social.github.handle}</div>
                    </div>
                    <span className="go">Browse my repositories <Icon name="arrow-ur" /></span>
                  </Reveal>
                </div>
              </div>
            </div>

            {/* Right: sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <Reveal variant="from-right" className="card">
                <div style={{ height: 4, background: 'linear-gradient(90deg, var(--blue), var(--purple))' }} />
                <div className="card-pad">
                  <div className="profile-mini">
                    <img src={personal.photo} alt={personal.name} />
                    <div>
                      <div className="photo-name" style={{ fontSize: '1rem' }}>{personal.name}</div>
                      <div className="photo-role">{personal.role}</div>
                      <div className="status" style={{ marginTop: '0.35rem' }}><span className="dot" style={{ width: 6, height: 6 }} /> Available now</div>
                    </div>
                  </div>
                  <SocialLinks />
                </div>
              </Reveal>

              <Reveal variant="from-right" delay={0.06} className="card card-pad">
                <div className="sub-label" style={{ marginTop: 0 }}>Quick facts</div>
                {[
                  ['cap',   'Education', 'B.Tech CSE — Kalasalingam University'],
                  ['chart', 'CGPA',      '8.4 / 10'],
                  ['pin',   'Location',  personal.location],
                  ['code',  'Core stack','Java · Spring Boot · React · MySQL'],
                  ['bolt',  'Availability', 'Full-time Software Engineer & Java Developer roles'],
                ].map(([icon, k, v]) => (
                  <div key={k} className="quick">
                    <Icon name={icon} />
                    <div><div className="k">{k}</div><div className="v">{v}</div></div>
                  </div>
                ))}
              </Reveal>

              <Reveal variant="from-right" delay={0.12} className="promise">
                <b><Icon name="clock" /> Quick replies</b>
                <p>I reply to every genuine message within <strong>24 hours</strong> — usually much sooner.</p>
              </Reveal>

              <Reveal variant="from-right" delay={0.16}>
                <ResumeButton className="btn btn-dark btn-block" label="Download Resume / CV" />
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactForm() {
  const [status, setStatus] = useState('idle'); // idle | sending | ok | error
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const update = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(personal.formspree, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('ok');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <form className="card form" onSubmit={submit}>
      <div className="form-row">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" required autoComplete="name" placeholder="Jane Doe" value={form.name} onChange={update} />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" value={form.email} onChange={update} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="subject">Subject</label>
        <input id="subject" name="subject" placeholder="Job opportunity, project, collaboration…" value={form.subject} onChange={update} />
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required placeholder="Tell me a little about what you have in mind…" value={form.message} onChange={update} />
      </div>
      <button type="submit" className="btn btn-primary btn-block" disabled={status === 'sending'}>
        {status === 'sending' ? <><span className="spinner" /> Sending…</> : <><Icon name="send" /> Send message</>}
      </button>

      {status === 'ok' && (
        <div className="form-status ok" role="status"><Icon name="check-circle" /> Thanks! Your message has been sent — I’ll get back to you soon.</div>
      )}
      {status === 'error' && (
        <div className="form-status err" role="alert">
          <Icon name="alert" /> Something went wrong. Please email me directly at&nbsp;<a href={`mailto:${personal.email}`} style={{ textDecoration: 'underline' }}>{personal.email}</a>.
        </div>
      )}
    </form>
  );
}
