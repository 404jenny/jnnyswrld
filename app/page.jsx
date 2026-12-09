import Link from 'next/link';
import { about, summary, experience, projects } from '@/lib/portfolio';
import { EMAIL } from '@/lib/chatbot';
import Hero from '@/components/home/Hero';
import Showcase from '@/components/home/Showcase';
import Releases from '@/components/home/Releases';

const STATS = [
  ['5', 'AI teams worked with', 'teams'],
  ['25', 'people on a team I coordinated', 'team_size'],
  ['3×', 'a day my news feed fills itself', 'pulls_per_day']
];
const LABEL = { Work: 'work', 'Side project': 'side_project' };

export default function Home() {
  const more = projects.filter((p) => p.tag === 'Work' || p.tag === 'Side project');
  return (
    <>
      <Hero name={about.name} />
      <main className="wrap">
        <section aria-labelledby="apps">
          <h2 className="sec2" id="apps">Try my apps, right here</h2>
          <p className="secsub">Real AI systems I built for work and for my own life, shown with sample data. Click around, nothing is saved.</p>
          <Showcase />
        </section>

        <section aria-labelledby="about">
          <h2 className="sec2" id="about">Dataset card: me</h2>
          <div className="dcard">
            <div className="dmain">
              <p className="dk">Description</p>
              <p className="dblurb">{about.blurb}</p>
            </div>
            <div className="dside">
              <div className="stats">
                {STATS.map(([n, t, k]) => (
                  <div className="stat lab" data-label={k} key={k}><b>{n}</b><span>{t}</span></div>
                ))}
              </div>
              <dl className="dfields">
                {summary.map((f) => (
                  <div key={f.label} className="lab" data-label={f.label.toLowerCase().replace(' ', '_')}><dt>{f.label}</dt><dd>{f.text}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section aria-labelledby="xp">
          <h2 className="sec2" id="xp">jenny / releases</h2>
          <p className="secsub">Every role shipped a new version of me. Tap a release to read its notes.</p>
          <Releases items={experience} />
        </section>

        <section aria-labelledby="more">
          <h2 className="sec2" id="more">More I&apos;ve built</h2>
          <div className="samples">
            {more.map((p) => {
              const body = (
                <>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                  <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                  {p.href && <span className="go2">Try the demo</span>}
                </>
              );
              const lab = `${LABEL[p.tag]} 0.9${p.name.length % 9}`;
              return p.href
                ? <Link href={p.href} className="sample lab" data-label={lab} key={p.name}>{body}</Link>
                : <div className="sample lab" data-label={lab} key={p.name}>{body}</div>;
            })}
            <Link href="/events" className="sample lab" data-label="public 0.99">
              <h3>Events Journal</h3>
              <p>Notes from AI meetups that become public write-ups when I flip one switch in Notion.</p>
              <span className="go2">Read the posts</span>
            </Link>
          </div>
        </section>

        <section className="cta" aria-labelledby="hello">
          <p className="meta"><span>next_release.md</span></p>
          <h2 id="hello">Your team could ship <span className="bbox still"><span className="blab">v6.0</span>the next version</span> of me.</h2>
          <p>I love turning messy, repetitive work into AI tools people actually want to use.</p>
          <div className="row">
            <a className="btn primary" href={`mailto:${EMAIL}`}>Email me</a>
            {about.links.map((l) => <a key={l.href} className="btn" href={l.href}>{l.label}</a>)}
          </div>
        </section>
      </main>
    </>
  );
}
