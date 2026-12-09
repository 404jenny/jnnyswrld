import Link from 'next/link';
import { about, summary, experience, projects } from '@/lib/portfolio';

export default function Home() {
  return (
    <main className="wrap">
      <header className="intro hero">
        <span className="tag">JNNYSWRLD</span>
        <h1>Hi, I'm {about.name}. I build AI systems that people use every day.</h1>
        <div className="row">
          <a className="btn primary" href="#experience">See my work</a>
          {about.links.map((l) => <a key={l.href} className="btn" href={l.href}>{l.label}</a>)}
        </div>
      </header>

      <section className="summary" aria-labelledby="summary">
        <h2 className="sec" id="summary">Quick summary</h2>
        <p className="lede">{about.blurb}</p>
        <dl className="facts">
          {summary.map((f) => (
            <div key={f.label}><dt>{f.label}</dt><dd>{f.text}</dd></div>
          ))}
        </dl>
      </section>

      <h2 className="sec" id="experience">Experience</h2>
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.org}>
            <h3>{e.org}</h3>
            <div className="by">{e.role}</div>
            <p>{e.summary}</p>
          </li>
        ))}
      </ol>

      <h2 className="sec" id="projects">Projects</h2>
      <div className="pgrid">
        {projects.map((p) => {
          const body = (
            <>
              <span className="tag">{p.tag}</span>
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
              {p.href && <span className="go">{p.href === '/events' ? 'Read the posts →' : 'Try the demo →'}</span>}
            </>
          );
          return p.href
            ? <Link key={p.name} href={p.href} className="panel link">{body}</Link>
            : <div key={p.name} className="panel">{body}</div>;
        })}
      </div>
    </main>
  );
}
