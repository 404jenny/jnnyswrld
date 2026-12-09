import Link from 'next/link';
import { about, summary, experience, projects } from '@/lib/portfolio';

// The systems that orbit me: each planet links to its live demo.
const PLANETS = [
  { name: 'AI Talk', note: 'news, 3× a day', href: '/news', color: 'var(--mango)', ring: 1, angle: -28 },
  { name: 'jnnyswrld', note: 'my planner', href: '/command', color: 'var(--pink)', ring: 2, angle: 200 },
  { name: 'Interview Coach', note: 'daily practice', href: '/prep', color: 'var(--mint)', ring: 3, angle: 32 },
  { name: 'Events Journal', note: 'public notes', href: '/events', color: 'var(--lav)', ring: 3, angle: 148 }
];
const RINGS = { 1: 112, 2: 172, 3: 232 };
const C = 260;

function Orbit() {
  return (
    <svg className="orbit" viewBox="-80 0 680 520" role="img" aria-labelledby="orbit-t">
      <title id="orbit-t">The systems I run every day, orbiting me</title>
      {Object.values(RINGS).map((r, i) => (
        <circle key={r} className="ring" cx={C} cy={C} r={r} style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
      <circle cx={C} cy={C} r="46" className="sun" />
      <text x={C} y={C + 6} textAnchor="middle" className="sunt">me</text>
      {PLANETS.map((p, i) => {
        const r = RINGS[p.ring], a = (p.angle * Math.PI) / 180;
        const x = C + r * Math.cos(a), y = C + r * Math.sin(a);
        const left = x < C - 20;
        return (
          <Link key={p.name} href={p.href} className="planet" style={{ animationDelay: `${0.5 + i * 0.12}s` }}>
            <circle cx={x} cy={y} r="15" fill={p.color} />
            <text x={left ? x - 24 : x + 24} y={y - 2} textAnchor={left ? 'end' : 'start'} className="pn">{p.name}</text>
            <text x={left ? x - 24 : x + 24} y={y + 16} textAnchor={left ? 'end' : 'start'} className="pnote">{p.note}</text>
          </Link>
        );
      })}
    </svg>
  );
}

const COLOR = { '/news': 'var(--mango)', '/command': 'var(--pink)', '/prep': 'var(--mint)', '/events': 'var(--lav)' };

export default function Home() {
  const daily = projects.filter((p) => p.tag === 'Daily' || p.tag === 'Public');
  const work = projects.filter((p) => p.tag === 'Work');
  const side = projects.filter((p) => p.tag === 'Side project');
  return (
    <>
      <header className="hero2">
        <div className="wrap herogrid">
          <div className="herotext">
            <p className="hi">Hi, I&apos;m {about.name}.</p>
            <h1>I find the places where AI can genuinely help, and then I build the thing.</h1>
            <p className="herosub">Self-taught {about.title}. Around me are the AI systems I run every day. Tap one to try it.</p>
            <div className="row">
              <a className="btn primary" href="#work">See my work</a>
              {about.links.map((l) => <a key={l.href} className="btn ghost" href={l.href}>{l.label}</a>)}
            </div>
          </div>
          <div className="orbitwrap">
            <Orbit />
            <ul className="orbitlist">
              {PLANETS.map((p) => (
                <li key={p.name}><Link href={p.href}><i style={{ background: p.color }} aria-hidden="true" /><b>{p.name}</b><span>{p.note}</span></Link></li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <main className="wrap">
        <section className="about" aria-label="About me">
          <p className="lede">{about.blurb}</p>
          <dl className="facts2">
            {summary.map((f) => (
              <div key={f.label}><dt>{f.label}</dt><dd>{f.text}</dd></div>
            ))}
          </dl>
        </section>

        <h2 className="sec" id="work">What I run every day</h2>
        <p className="secsub">Personal AI systems on top of my own Notion. Each one has a live demo with sample data.</p>
        <div className="runs">
          {daily.map((p) => (
            <Link key={p.name} href={p.href} className="run" style={{ '--c': COLOR[p.href] }}>
              <span className="runname"><i aria-hidden="true" />{p.name}</span>
              <span className="runbody">
                <span>{p.summary}</span>
                <span className="stack">Built with {p.stack.join(', ')}</span>
              </span>
              <span className="runcta">{p.href === '/events' ? 'Read the posts' : 'Try the demo'}</span>
            </Link>
          ))}
        </div>

        <h2 className="sec">At work</h2>
        <div className="workgrid">
          {work.map((p) => (
            <section key={p.name} className="panel wk">
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
            </section>
          ))}
        </div>

        <h2 className="sec" id="experience">Experience</h2>
        <ol className="xp">
          {experience.map((e) => (
            <li key={e.org}>
              <h3>{e.org}</h3>
              <div>
                <p className="role">{e.role}</p>
                <p>{e.summary}</p>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="sec">On the side</h2>
        <ul className="side2">
          {side.map((p) => (
            <li key={p.name}><b>{p.name}</b><span>{p.summary}</span></li>
          ))}
        </ul>
      </main>
    </>
  );
}
