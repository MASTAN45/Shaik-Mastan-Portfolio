import { Link } from 'react-router-dom';
import { personal, education, achievements, leadership, valueProps } from '../data/portfolio';
import { useTitle } from '../hooks';
import Experience from '../components/sections/Experience';
import { Banner, CTA, Icon, ResumeButton, Reveal, SectionHead } from '../components/common';
import AchievementCard from '../components/cards/AchievementCard';

const FACTS = [
  ['Education',  'B.Tech CSE — Kalasalingam University (2026)'],
  ['CGPA',       '8.4 / 10'],
  ['Experience', 'Software Engineer Trainee — Matrimony.com'],
  ['Research',   'IEEE-published co-author — IECCT 2026'],
  ['Based in',   personal.location],
  ['Hometown',   personal.hometown],
  ['Focus',      'Java · Spring Boot · Full-Stack'],
  ['Status',     'Open to full-time roles'],
];

export default function About() {
  useTitle('About');

  return (
    <div className="page">
      <Banner
        label="About Me"
        title="An engineer who builds"
        accent="software that holds up in the real world."
        lead="Java Developer and Software Engineer. I turn real-world problems into secure, well-structured applications — and I care about the people who depend on what I build."
      />

      {/* ── Story + portrait ── */}
      <section className="section white">
        <div className="container">
          <div className="story-grid">
            <div className="story">
              <Reveal>
                <div className="label">My Story</div>
                <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>How I got here</h2>
              </Reveal>
              <Reveal delay={0.05}>
                <p>
                  I’m <strong>{personal.fullName}</strong>, a Java Full Stack Developer and Computer Science graduate from
                  <strong> Kalasalingam University</strong> (CGPA 8.4), originally from Darsi, Andhra Pradesh. I started coding
                  because I wanted to understand how the systems I used every day actually worked — and that curiosity became a
                  career.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  My flagship project, <strong>GoldenHour</strong>, is a live blood-donor matching platform built with Java,
                  Spring Boot, React and MySQL — secured with JWT, role-based access and admin 2FA, backed by hundreds of automated
                  tests, and deployed with Docker. Alongside it I built <strong>Mastry AI</strong>, a full-stack career-prep app,
                  and <strong>AutoMedix</strong>, a Core Java hospital management system.
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <p>
                  I also co-authored and presented, as lead presenter, an <strong>IEEE-published research paper</strong> at
                  IECCT 2026 — an experience that sharpened how I research, evaluate and communicate technical work.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <p>
                  Most recently, as a <strong>Software Engineer Trainee at Matrimony.com</strong> (Aug – Dec 2025), I completed
                  structured industry training in DSA and problem-solving, Linux and Git team workflows, and full-stack development
                  with TypeScript, Angular, Node.js and Express.js, applying each module in hands-on technical assignments with mentors.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <p>
                  Before that, through the <strong>JPMorgan Chase Software Engineering program</strong>, I built a real-time stock
                  visualization tool with the Perspective library and learned how production frontends handle live financial data.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p>
                  Outside code, I lead social media for the <strong>GeeksforGeeks KARE Student Chapter</strong>, where we grew
                  engagement by 40%, and I regularly mentor peers on Java, data structures and hackathon projects.
                </p>
              </Reveal>

              <div className="facts">
                {FACTS.map(([k, v], i) => (
                  <Reveal key={k} delay={0.03 * i} className="fact">
                    <div className="k">{k}</div>
                    <div className="v">{v}</div>
                  </Reveal>
                ))}
              </div>

              <Reveal className="btn-row" style={{ marginTop: '2rem' }}>
                <ResumeButton className="btn btn-primary" label="Download Resume" />
                <Link to="/contact" className="btn btn-ghost">Get in touch <Icon name="arrow" /></Link>
              </Reveal>
            </div>

            <Reveal variant="from-right" className="portrait">
              <div className="card portrait-card">
                <img src={personal.aboutPhoto} alt={personal.name} loading="lazy" />
                <div className="cap">
                  <div className="photo-name" style={{ fontSize: '1.08rem' }}>{personal.name}</div>
                  <div className="photo-role">Java Developer</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Experience ── */}
      <Experience tint />

      {/* ── Education timeline ── */}
      <section className="section white">
        <div className="container">
          <SectionHead label="Education" title="Academic background" sub="A consistent record of strong academic performance, from school to university." />
          <div className="timeline">
            {education.map((e, i) => (
              <Reveal key={e.institution} delay={i * 0.08} className="tl-item" style={{ '--c': e.color }}>
                <span className="tl-dot" />
                <div className="card tl-card">
                  <div className="tl-top">
                    <div className="tl-title">
                      <div className="icon-box"><Icon name={e.icon} /></div>
                      <div>
                        <div className="tl-inst">{e.institution}</div>
                        <div className="tl-degree">{e.degree}</div>
                      </div>
                    </div>
                    <div className="tl-score"><b>{e.score}</b><span>{e.scoreLabel}</span></div>
                  </div>
                  <div className="tl-foot">
                    <div><div className="k">Period</div><div className="v">{e.period}</div></div>
                    <div><div className="k">Location</div><div className="v">{e.location}</div></div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Achievements ── */}
      <section className="section tint" id="achievements" style={{ scrollMarginTop: 'var(--nav-h)' }}>
        <div className="container">
          <SectionHead label="Achievements" title="Awards & recognition" sub="Research published, competitions won, courses topped and communities recognised." />
          <div className="grid-3">
            {achievements.map((a, i) => <AchievementCard key={a.title} a={a} delay={(i % 3) * 0.08} />)}
          </div>
        </div>
      </section>

      {/* ── Leadership ── */}
      <section className="section white">
        <div className="container">
          <SectionHead label="Leadership" title="Beyond the keyboard" sub="Community, communication and mentoring are a big part of who I am." />
          <div className="lead-grid">
            <Reveal variant="from-left" className="lead-photo">
              <img src={personal.speakingPhoto} alt={`${personal.name} speaking at Kalasalingam University after completing the Google Generative AI Study Jams`} loading="lazy" />
              <div className="cap">
                <span className="cap-kicker"><Icon name="award" /> Google Generative AI Study Jams · First to complete</span>
                <b>First on campus to finish, then on stage</b>
                <small>Earned the certification and a special swag pack, then shared the learning path and key takeaways with fellow students at Kalasalingam University</small>
              </div>
            </Reveal>
            <div className="lead-stack">
              {leadership.map((l, i) => (
                <Reveal key={l.role} delay={i * 0.1} className="card hover lead-card" style={{ '--c': i ? '#7c3aed' : '#059669' }}>
                  <div className="lead-head">
                    <div className="icon-box"><Icon name={l.icon} /></div>
                    <div>
                      <div className="lead-role">{l.role}</div>
                      <div className="lead-org">{l.org}</div>
                    </div>
                  </div>
                  <div className="lead-inst">{l.institution}</div>
                  <ul className="bullets">
                    {l.bullets.map(b => <li key={b}><Icon name="check-circle" />{b}</li>)}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── How I contribute ── */}
      <section className="section tint">
        <div className="container">
          <SectionHead label="How I contribute" title="What I bring to your organisation" />
          <div className="grid-2">
            {valueProps.map((v, i) => (
              <Reveal key={v.title} delay={(i % 2) * 0.08} className="card hover topline card-pad" style={{ '--c': v.color }}>
                <div className="icon-box"><Icon name={v.icon} /></div>
                <div className="card-title">{v.title}</div>
                <p className="card-text">{v.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA title="Sounds like a fit?" text="Let’s talk. I’m available for interviews and happy to walk you through any of my projects.">
        <ResumeButton className="btn btn-light" label="Download Resume" />
        <Link to="/contact" className="btn btn-primary">Get in touch <Icon name="arrow" /></Link>
      </CTA>
    </div>
  );
}
