import BackHome from '@/components/BackHome';
import DemoNote from '@/components/DemoNote';

export const metadata = { title: 'Bid Opportunity Reviewer, a bid-screening agent', description: 'A ChatGPT Enterprise agent that finds and ranks bid opportunities in sales inboxes. Live demo with fictional bids.' };

const PARTS = [
  ['📥', 'Skims the inbox', 'Reads every email in a shared Outlook inbox, so nobody has to dig through it by hand.'],
  ['🧹', 'Filters the noise', 'Drops newsletters, invoices, notifications, internal chatter and spam, and removes duplicates so each opportunity shows up once.'],
  ['🔎', 'Screens each bid', 'Scores scope fit, client fit and history, deadline, value, and runs a scam and risk check.'],
  ['📋', 'Writes the report', 'Ranks the best opportunities with a recommendation, the evidence behind each score, and advice for the sales manager, who makes the final call.']
];
const BUILT = [
  ['Built on ChatGPT Enterprise', 'Skills for scam detection, evidence review, client fit and recommendations, written from the company’s own documents. Senders are checked up front, since bid emails often carry spoofed links.'],
  ['Read-only and advisory', 'It never replies or acts on its own. People make the call, and every score points back to the lines in the email.'],
  ['Tested before launch', 'I wrote a 10-bid test set of fictional bids with an answer key, and tuned the rules on the misses.']
];

export default function Bids() {
  return (
    <main className="wrap">
      <BackHome />
      <header className="intro">
        <h1>Bid Opportunity Reviewer, my bid-screening agent</h1>
        <p>An agent I built at work for a building automation company. It finds the bids worth chasing in a busy inbox and tells sales why, so nobody wastes time on the wrong ones.</p>
      </header>
      <DemoNote>Live demo with a fictional company and fictional bids. Ask it to review the inbox, tap a score to see its evidence, then tune the rubric and check the eval in the sidebar. Nothing is saved.</DemoNote>
      <div className="demoframe">
        <div className="demobar"><i /><i /><i /><span>Bid Opportunity Reviewer</span><a href="/bids-demo/index.html" target="_blank" rel="noopener">Open full screen ↗</a></div>
        <iframe src="/bids-demo/index.html" title="Bid Opportunity Reviewer demo with fictional bids" loading="lazy" style={{ background: '#ffffff' }} />
      </div>
      <h2 className="sec">What it does</h2>
      <div className="parts">
        {PARTS.map(([e, t, d]) => (
          <section className="panel" key={t}><h3><span aria-hidden="true">{e}</span> {t}</h3><p>{d}</p></section>
        ))}
      </div>
      <h2 className="sec">How it’s built</h2>
      <div className="parts three">
        {BUILT.map(([t, d]) => (
          <section className="panel" key={t}><h3>{t}</h3><p>{d}</p></section>
        ))}
      </div>
    </main>
  );
}
