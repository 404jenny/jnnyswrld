import Link from 'next/link';

const PORTALS = [
  { href: '/rag', img: '/portals/rag.jpg', name: 'Role-aware SharePoint agent', note: 'Shipped company-wide at work. Answers based on what your role can see.', label: 'work 0.99' },
  { href: '/bids', img: '/portals/bids.jpg', name: 'Bid Opportunity Reviewer', note: 'An agent that finds the bids worth chasing in a noisy inbox.', label: 'work 0.97' },
  { href: '/news', img: '/portals/news.jpg', name: 'AI Talk', note: 'My AI news feed, filled three times a day.', label: 'daily 0.98' },
  { href: '/command', img: '/portals/command.jpg', name: 'jnnyswrld', note: 'The planner I run my life from.', label: 'daily 0.97' },
  { href: '/prep', img: '/portals/prep.jpg', name: 'Interview Coach', note: 'Rehearse answers until they sound like you.', label: 'daily 0.96' },
  { href: '/events', img: null, name: 'Events Journal', note: 'What I learn at AI meetups, written up in public.', label: 'public 0.99' }
];

export default function Portals() {
  return (
    <div className="portals">
      {PORTALS.map((p) => (
        <Link key={p.href} href={p.href} className="portal lab" data-label={p.label}>
          <span className="pview" aria-hidden="true">
            {p.img ? <img src={p.img} alt="" loading="lazy" width="900" height="570" /> : <span className="pnoimg"><b>AI meetup notes</b><i>Demo nights, panels and talks</i></span>}
          </span>
          <span className="pbody">
            <b>{p.name}</b>
            <span>{p.note}</span>
            <span className="enter">Step inside</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
