import Link from 'next/link';
import { about, summary, experience, projects } from '@/lib/portfolio';
import { EMAIL } from '@/lib/chatbot';
import Hero from '@/components/home/Hero';
import Showcase from '@/components/home/Showcase';
import Experience from '@/components/home/Experience';

const STATS = [
  ['5', 'AI teams I’ve worked with, from Tesla to Meta'],
  ['25', 'people on the vendor team I coordinated at Adept'],
  ['3×', 'a day my news feed fills itself with AI news']
];

export default function Home() {
  const more = projects.filter((p) => p.tag === 'Work' || p.tag === 'Side project');
  return (
    <>
      <Hero name={about.name} title={about.title} />
      <main className="wrap">
        <section aria-labelledby="apps">
          <h2 className="sec2" id="apps">Try my apps, right here</h2>
          <p className="secsub">Real AI systems I run every day on my own Notion, shown with sample data. Click around, nothing is saved.</p>
          <Showcase />
        </section>

        <section aria-labelledby="about">
          <h2 className="sec2" id="about">A quick look at me</h2>
          <div className="bento">
            <div className="tile big spot"><p>{about.blurb}</p></div>
            {STATS.map(([n, t]) => (
              <div className="tile stat spot" key={t}><b>{n}</b><span>{t}</span></div>
            ))}
            {summary.map((f) => (
              <div className="tile fact spot" key={f.label}><h3>{f.label}</h3><p>{f.text}</p></div>
            ))}
          </div>
        </section>

        <section aria-labelledby="xp">
          <h2 className="sec2" id="xp">Where I&apos;ve worked</h2>
          <Experience items={experience} />
        </section>

        <section aria-labelledby="more">
          <h2 className="sec2" id="more">More I&apos;ve built</h2>
          <div className="moregrid">
            {more.map((p) => (
              <div className="tile spot" key={p.name}>
                <span className="kind2">{p.tag === 'Work' ? 'At work' : 'Side project'}</span>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
              </div>
            ))}
            <Link href="/events" className="tile spot evt">
              <span className="kind2">Public</span>
              <h3>Events Journal</h3>
              <p>Notes from AI meetups that become public write-ups when I flip one switch in Notion.</p>
              <span className="go2">Read the posts</span>
            </Link>
          </div>
        </section>

        <section className="cta spot" aria-labelledby="hello">
          <h2 id="hello">Let&apos;s build something useful.</h2>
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
