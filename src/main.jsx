import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import './style.css';

const sections = [
  { id: 'about', label: 'About Me', number: '00' },
  { id: 'education', label: 'Education', number: '01' },
  { id: 'publications', label: 'Publications', number: '02' },
  { id: 'awards', label: 'Awards', number: '03' },
  { id: 'internships', label: 'Internships', number: '04' },
  { id: 'services', label: 'Services', number: '05' },
];

const education = [
  { date: 'Sep 2027 — Jun 2030', title: 'M.E. in Electronic Information', org: 'Zhejiang University',
    detail: <>Advisor: Prof. <a href="https://person.zju.edu.cn/lc">Ling Chen</a></>, tag: 'Expected' },
  { date: 'Sep 2023 — Jun 2027', title: 'B.E. in Software Engineering', org: 'Zhejiang University', detail: 'GPA: 4.67/5' },
];

const awards = [
  { date: '2025, 2026', title: 'Zhejiang Provincial Scholarship', org: 'Zhejiang Provincial Government', tag: '× 2' },
  { date: '2024, 2025, 2026', title: 'Zhejiang University Second-Class Scholarship', org: 'Zhejiang University', tag: '× 3' },
];

const services = [
  { label: 'Teaching Assistant', items: [
    { date: 'Spring 2025', title: 'Database System', org: 'Zhejiang University' },
    { date: 'Autumn 2026', title: 'Computer Networks', org: 'Zhejiang University' },
  ] },
  { label: 'Youth League Branch Secretary', items: [
    { date: 'Apr 2024 — Jun 2027', title: 'SE2303', org: 'Zhejiang University' },
  ] },
];

function useActiveSection() {
  const [active, setActive] = useState('about');
  useEffect(() => {
    const nodes = sections.map(({ id }) => document.getElementById(id));
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).at(-1);
      if (visible) setActive(visible.target.id);
    }, { threshold: 0.3 });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return active;
}

function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') === 'dark' ? 'dark' : 'light');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);
  return [theme, () => setTheme(current => current === 'dark' ? 'light' : 'dark')];
}

function SideNav() {
  const active = useActiveSection();
  const [, toggleTheme] = useTheme();
  return <nav className="side-nav" aria-label="Page sections">
    <div className="side-nav-links">
      {sections.map(({ id, label, number }) => <a key={id} className="side-link" href={`#${id}`} data-num={number} aria-current={active === id ? 'location' : undefined}>{label}</a>)}
    </div>
    <button type="button" className="side-theme-btn" onClick={toggleTheme} aria-label="Toggle dark mode">◐</button>
  </nav>;
}

function Section({ id, title, children }) {
  const { number } = sections.find(section => section.id === id);
  return <section id={id} className="swiss-section" aria-labelledby={`${id}-title`}>
    <div className="section-num" aria-hidden="true">{number}</div>
    <h2 className="section-heading" id={`${id}-title`}>{title}</h2>
    {children}
  </section>;
}

function Row({ date, title, org, detail, tag }) {
  return <div className="row row-inline">
    <span className="row-date">{date}</span>
    <div className="row-main"><h3>{title}{tag && <span className="swiss-tag accent">{tag}</span>}</h3></div>
    <p className="row-side"><span>{org}</span>{detail && <span className="detail">{detail}</span>}</p>
  </div>;
}

function App() {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <SideNav />
    <main className="main-content" id="main-content">
      <section id="about" className="swiss-section" aria-labelledby="about-title">
        <div className="section-num" aria-hidden="true">00</div>
        <div className="about-layout">
          <h1 className="about-name" id="profile-name">Zhihao Zhong</h1>
          <div className="about-meta">
            <p className="role-line">Master Student</p>
            <span className="about-sep" aria-hidden="true">—</span>
            <p className="uni-line">Zhejiang University</p>
          </div>
          <div className="red-rule" aria-hidden="true" />
          <h2 className="section-heading" id="about-title">About Me</h2>
          <h3 className="sub-label">Self Introduction</h3>
          <p className="about-desc">I am a pre-master student at the <a href="http://www.cs.zju.edu.cn/csen/main.htm">College of Computer Science and Technology</a>, <a href="https://www.zju.edu.cn/">Zhejiang University (ZJU)</a>, supervised by <a href="https://person.zju.edu.cn/lc">Prof. Ling Chen</a>. I expect to receive my bachelor's degree in software engineering from Zhejiang University in 2027.</p>
          <div>
            <h3 className="sub-label">Research Interests</h3>
            <div className="tag-row">
              <span className="swiss-tag">LLM for Time Series Prediction</span>
              <span className="swiss-tag">Agentic RL</span>
              <span className="swiss-tag">Multi-Mode Fusion</span>
            </div>
          </div>
        </div>
      </section>

      <Section id="education" title="Education">
        {education.map(item => <Row key={item.title} {...item} />)}
      </Section>

      <Section id="publications" title="Publications">
        <p className="placeholder">More to come.</p>
      </Section>

      <Section id="awards" title="Awards">
        {awards.map(item => <Row key={item.title} {...item} />)}
      </Section>

      <Section id="internships" title="Internships">
        <Row date="Apr 2026 — Jul 2026" title="AURORA Studio, Tencent" org="Game Server Development" />
      </Section>

      <Section id="services" title="Services">
        {services.map(({ label, items }) => <div className="row-group" key={label}>
          <h3 className="sub-label">{label}</h3>
          {items.map(item => <Row key={item.title} {...item} />)}
        </div>)}
      </Section>

      <footer className="swiss-footer">
        <span>© 2026 Zhihao Zhong · Last updated Dec 5, 2026</span>
        <span>Theme adapted from <a href="https://github.com/Galaxy-Dawn/academic-homepage-templates">Swiss</a></span>
      </footer>
    </main>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
