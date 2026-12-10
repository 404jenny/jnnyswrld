import BackHome from '@/components/BackHome';
import DemoNote from '@/components/DemoNote';

export const metadata = { title: 'Role-aware SharePoint agent, a concept demo', description: 'A role-aware SharePoint agent I shipped company-wide, rebuilt as a concept demo of role-based RAG.' };

const PARTS = [
  ['🪪', 'Knows who’s asking', 'Your sign-in tells the assistant your role, and your role decides which documents you can use.'],
  ['🔎', 'Retrieves from the source of truth', 'It searches company documents, here standing in for SharePoint, and pulls the passages that match.'],
  ['🔒', 'Checks permissions first', 'Passages your role can’t access are removed before the answer is written, so they can’t leak.'],
  ['📎', 'Answers with sources', 'Every answer cites the documents it came from. If nothing allowed matches, it says so.']
];
const BUILT = [
  ['Site audit and tiers', 'I went through the 300+ SharePoint sites my account could see, out of 2,000+ company-wide, one by one. Approved content goes to everyone, restricted content only to listed roles, and off-limits content like payroll and IT credentials is never indexed.'],
  ['Role-based access (RBAC)', 'The access grid is the RBAC setting. Change it and the answers change. Getting this right was most of the real work.'],
  ['Learned on the job', 'I’d used ChatGPT, but never in an enterprise setting. I ramped up through research and OpenAI Academy tutorials while building it.'],
  ['Closing the real gap', 'Connecting SharePoint directly inside ChatGPT exposed everything a user could reach, so IT could pull HR data. I fixed it with an agent-owned service account and Microsoft’s Restricted Content Discovery, a new security layer released near the end of the two-month project.'],
  ['Tested before launch', 'Every layer was tested before company-wide rollout. Here, leak tests ask questions as each role and fail if restricted content leaks or the right content gets over-blocked.']
];

export default function Rag() {
  return (
    <main className="wrap">
      <BackHome />
      <header className="intro">
        <h1>Role-aware SharePoint agent</h1>
        <p>At work I shipped a ChatGPT Enterprise agent that answers from approved SharePoint sites based on each person’s role, and it went out to the whole company. Before launch I audited 300+ sites, got the approved list signed off by leadership, and closed an access gap, and tested it with real users. This demo shows how it works, with a fictional company and fictional documents.</p>
      </header>
      <DemoNote>Ask a question, then switch who's signed in and watch the answer change. Change access in Access settings and watch the leak tests react. Nothing is saved.</DemoNote>
      <div className="demoframe">
        <div className="demobar"><i /><i /><i /><span>Role-aware assistant</span><a href="/rag-demo/index.html" target="_blank" rel="noopener">Open full screen ↗</a></div>
        <iframe src="/rag-demo/index.html" title="Role-aware RAG demo with fictional documents" loading="lazy" style={{ background: '#ffffff' }} />
      </div>
      <h2 className="sec">How it works</h2>
      <div className="parts">
        {PARTS.map(([e, t, d]) => (
          <section className="panel" key={t}><h3><span aria-hidden="true">{e}</span> {t}</h3><p>{d}</p></section>
        ))}
      </div>
      <h2 className="sec">What it shows</h2>
      <div className="parts three">
        {BUILT.map(([t, d]) => (
          <section className="panel" key={t}><h3>{t}</h3><p>{d}</p></section>
        ))}
      </div>
    </main>
  );
}
