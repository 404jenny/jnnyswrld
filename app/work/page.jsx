import Link from 'next/link';
import { about, experience, projects } from '@/lib/portfolio';

export const metadata = { title: 'Work' };

export default function Work() {
  return (
    <main className="wrap">
      <header className="intro">
        <h1>{about.name}, {about.title}</h1>
        <p>{about.blurb}</p>
        <div className="row">
          {about.links.map((l) => <a key={l.href} className="btn" href={l.href}>{l.label}</a>)}
        </div>
      </header>

      <h2 className="sec">Projects</h2>
      <div className="pgrid">
        {projects.map((p) => {
          const body = (
            <>
              <span className="tag">{p.tag}</span>
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
              {p.href && <span className="go">Open demo →</span>}
            </>
          );
          return p.href
            ? <Link key={p.name} href={p.href} className="panel link">{body}</Link>
            : <div key={p.name} className="panel">{body}</div>;
        })}
      </div>

      <h2 className="sec">Experience</h2>
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.org}>
            <h3>{e.org}</h3>
            <div className="by">{e.role}</div>
            <p>{e.summary}</p>
          </li>
        ))}
      </ol>
    </main>
  );
}
