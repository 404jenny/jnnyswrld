import { about, summary, experience, projects, skills } from '@/lib/portfolio';
import { EMAIL } from '@/lib/portfolio';
import Hero from '@/components/home/Hero';
import Portals from '@/components/home/Portals';
import Releases from '@/components/home/Releases';

const STATS = [
  ['300+', 'of 2,000+ SharePoint sites audited before shipping company-wide', 'sites_audited'],
  ['25', 'annotators I led at Adept', 'team_size'],
  ['5', 'companies where I’ve worked on AI, from Tesla to ATS', 'teams']
];
const LABEL = { Work: 'work', 'Side project': 'side_project' };

export default function Home() {
  // Work projects already live in the training log, so only side projects show here.
  const more = projects.filter((p) => !p.href && p.tag === 'Side project');
  return (
    <>
      <Hero name={about.name} />
      <main className="wrap">
        <section aria-labelledby="about">
          <h2 className="sec2" id="about">About <span className="bbox still"><span className="blab">dataset card</span>me</span></h2>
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

        <section aria-labelledby="portals">
          <h2 className="sec2" id="portals">Step into my projects</h2>
          <p className="secsub">Tap one to step inside: the story behind it, plus a live demo.</p>
          <Portals />
        </section>

        <section aria-labelledby="xp">
          <h2 className="sec2" id="xp">jenny / training_run.log</h2>
          <p className="secsub">Each role taught me something new. In AI, an epoch is one full round of training, so here each job is one. Tap an epoch to read its notes.</p>
          <Releases items={experience} />
        </section>

        <section aria-labelledby="skills">
          <h2 className="sec2" id="skills">What I bring</h2>
          <p className="secsub">Skills I’ve used on real projects. Each one shows up in the work above.</p>
          <div className="skills">
            {skills.map((g) => (
              <div className="skg lab" data-label={`class: ${g.label}`} key={g.group}>
                <h3>{g.group}</h3>
                <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="morestrip" aria-labelledby="more">
          <h2 id="more">Also built</h2>
          <ul>
            {more.map((p) => (
              <li key={p.name}><b>{p.url ? <a href={p.url}>{p.name}<span className="ext">{p.url.replace('https://', '')}</span></a> : p.name}</b><span>{p.summary}</span></li>
            ))}
          </ul>
        </section>

        <section className="cta" aria-labelledby="hello">
          <p className="meta"><span>epoch_6.yaml</span><span>status: awaiting data</span></p>
          <h2 id="hello">Looking for my <span className="nowrap"><span className="bbox still"><span className="blab">epoch 6</span>next team</span>.</span></h2>
          <p>I love finding new ways to use AI and helping people get more done with it. If your team has a problem AI could help with, let’s build something useful together.</p>
          <p className="ctanote">Want my resume? Email me or send me a message on LinkedIn and I’ll share it.</p>
          <div className="row">
            <a className="btn primary" href={`mailto:${EMAIL}`}>Email me</a>
            {about.links.map((l) => <a key={l.href} className="btn" href={l.href}>{l.label}</a>)}
          </div>
        </section>
      </main>
    </>
  );
}
