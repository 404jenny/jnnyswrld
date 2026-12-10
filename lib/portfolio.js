// Public portfolio content. Edit freely: this file is the only source for /work.
// Keep anything confidential to an employer out of here.

export const about = {
  name: 'Jenny',
  title: 'AI builder',
  blurb:
    'I love building with AI and finding the places where it can genuinely help. I started out labeling and auditing AI training data at Tesla, Carvana, Adept and Meta, and that work made me curious enough to start building myself. Most recently at ATS Automation, I was the company’s first dedicated AI specialist: I shipped a role-aware SharePoint agent to the whole company, built an agent that helps sales find the right bids, and helped coworkers use AI safely through our AI Hub channel and a hands-on workshop. Along the way I discovered AI solutions and enablement, and I’ve been pulled toward it ever since. It’s exactly where I want to be next. I’m not a classically trained coder: I learn by reverse engineering, taking the code I build with Claude and working through it until I understand it. I care about meaningful work: I love getting people on board with AI, teaching good practices, and making work faster and simpler. Used well, AI can do a lot of good. I’m happiest finding the problem, building the solution, and helping people actually use it.',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vuong-anh-truong' },
    { label: 'GitHub', href: 'https://github.com/404jenny' }
  ]
};

// Quick summary shown under the intro.
export const summary = [
  { label: 'Latest', text: 'Shipped AI agents at ATS Automation, a building automation company (2026).' },
  { label: 'Focus', text: 'Agents, RAG, evals, and helping teams adopt AI safely.' },
  { label: 'Background', text: 'Data and model work at Tesla, Carvana, Adept and Meta.' },
  { label: 'Every day', text: 'I run my own AI tools: AI Talk for news, jnnyswrld for planning, and Interview Coach for practice.' }
];

export const experience = [
  {
    org: 'ATS Automation, Building Control Solutions',
    role: 'Engineering Aide (AI), internship',
    dates: 'May to Aug 2026',
    summary:
      'The company’s first dedicated AI specialist. Shipped a ChatGPT Enterprise agent that answers from SharePoint by role: audited 300+ sites, closed an access gap before launch, and tested it with real users. Built the Bid Opportunity Reviewer, an agent that finds and ranks bid opportunities in sales inboxes and recommends which to pursue. Evaluated Claude vs. ChatGPT and replacements for our IT service desk, bringing Ravenna to the team after Camp AI, a Seattle AI meetup hosted by Auth0. Also moderated the AI Hub channel in Teams and ran a Notion workshop.'
  },
  {
    org: 'Meta',
    role: 'Data Labeling Analyst II, contract',
    dates: 'May to Nov 2024',
    summary:
      'Worked on Meta FAIR’s Segment Anything video project, which teaches a model to recognize and track moving objects in video. Each day I audited 100 to 200 video annotation jobs from third-party vendors, passing or failing each with specific feedback (like a box drifting off the object, or a missing annotation in the next frame). I tracked trends in Google Sheets, escalated patterns to my project lead, and helped refine and build the guidelines.'
  },
  {
    org: 'Adept',
    role: 'AI Operations',
    dates: 'Apr to Dec 2023',
    summary:
      'Part of a new five-person team building Adept’s browser agent, a Chrome extension that helps knowledge workers with everyday tasks. I owned the Shopify workflow: studied how people shop, wrote the guidelines and test prompts, and led about 25 vendor annotators collecting interaction data. We also dogfooded the agent with a screen recorder that captured every click and keystroke, and engineers used that data to teach the model to use real websites.'
  },
  {
    org: 'Carvana',
    role: 'Data Analyst, AI/ML',
    dates: 'Feb 2021 to Nov 2022',
    summary:
      'Improved Carvana’s customer chatbot by curating its intent data. For each intent, like making a payment, I found weak intents on Tableau dashboards, pulled real conversations from BigQuery with SQL in Jupyter, reviewed how confidently each message matched the intent, removed the ones that didn’t fit, and wrote new example sentences when an intent was short on data, so the chatbot got better at understanding what people asked. We tracked each intent’s scores on a metrics dashboard and reviewed them weekly with product and engineering to decide what to improve next.'
  },
  {
    org: 'Tesla',
    role: 'Computer Vision Annotation Specialist, Autopilot',
    dates: 'Oct 2019 to Feb 2021',
    summary:
      'Annotated driving data for the Autopilot team to help improve Full Self-Driving. Each day I reviewed clips frame by frame and annotated 50 to 100+ images with tight, accurate bounding boxes, kept only frames worth labeling, joined guideline syncs to stay aligned, and gave feedback to my team lead. It’s where my AI path started.'
  }
];

export const projects = [
  {
    name: 'Role-aware SharePoint agent',
    tag: 'Work',
    href: '/rag',
    summary:
      'Shipped company-wide: a ChatGPT Enterprise agent that answers from approved SharePoint sites based on each person’s role. I audited 300+ sites and got the approved list signed off by leadership. Then I found a real gap: connecting SharePoint directly in ChatGPT exposed everything a user could reach, so IT could pull HR data. I closed it with an agent-owned service account and Microsoft’s Restricted Content Discovery, and tested with real users before launch.',
    stack: ['ChatGPT Enterprise', 'Microsoft Copilot', 'SharePoint', 'RAG', 'RBAC']
  },
  {
    name: 'AI Hub, a Teams channel for AI help',
    tag: 'Work',
    summary:
      'I created and moderated the company’s AI Hub channel in Microsoft Teams: answering coworkers’ AI questions, handling safety and privacy concerns, sharing tips and updates, and running a hands-on Notion workshop.',
    stack: ['Microsoft Teams', 'ChatGPT Enterprise', 'Workshops']
  },
  {
    name: 'Bid Opportunity Reviewer',
    tag: 'Work',
    href: '/bids',
    summary:
      'Built on ChatGPT Enterprise for the sales team: skims Outlook inboxes, filters out the noise, removes duplicates, checks senders for spoofed links, and ranks the best bid opportunities with a recommendation and advice. Sales makes the final bid/no-bid call. Tested on a 10-bid set.',
    stack: ['Agents', 'Skills', 'Evals']
  },
  {
    name: 'AI Talk, my AI news feed',
    tag: 'Daily',
    href: '/news',
    summary: 'Scheduled pulls fill my Notion with the day’s AI news three times a day, and I read it in a Claude app that looks like a newspaper front page. Try the live demo.',
    stack: ['Notion', 'Claude artifacts', 'Scheduled tasks']
  },
  {
    name: 'jnnyswrld, my command center',
    tag: 'Daily',
    href: '/command',
    summary: 'The planner I run my life from: day planning, calendar, habits, a scrapbook diary, money and more, built as a Claude app on my Notion. Try the live demo.',
    stack: ['Notion', 'Claude artifacts', 'Two-way sync']
  },
  {
    name: 'Interview Coach, my rehearsal app',
    tag: 'Daily',
    href: '/prep',
    summary: 'Learn answers step by step, quiz myself, and rehearse STAR stories until they sound like me.',
    stack: ['Notion', 'Claude']
  },
  {
    name: 'Events Journal',
    tag: 'Public',
    href: '/events',
    summary: 'Notes from AI meetups that become public write-ups when I flip one switch in Notion.',
    stack: ['Notion API', 'Next.js', 'Vercel']
  },
  {
    name: 'PERSEI',
    tag: 'Side project',
    summary: 'Multi-agent orchestration hub where you plug in your own API keys.',
    stack: ['Agents']
  }
];

// Skills, grouped. Only things backed by real work in the job bank.
export const skills = [
  { group: 'Building with AI', label: 'build', items: ['AI agents on ChatGPT Enterprise', 'RAG with cited sources', 'Prompt engineering', 'Agent evals and test sets', 'Claude and ChatGPT', 'MCP', 'Scheduled AI automations'] },
  { group: 'Safe AI rollout', label: 'govern', items: ['Role-based access (RBAC)', 'SharePoint access governance', 'Content tiers for AI', 'Microsoft Copilot security layer', 'Leak testing before launch'] },
  { group: 'Helping people use AI', label: 'enable', items: ['Training guides and workshops', 'Explaining AI in plain language', 'Finding where AI fits', 'Leading vendor teams'] },
  { group: 'Data and quality', label: 'data', items: ['SQL and BigQuery', 'Tableau dashboards', 'Intent data for chatbots', 'Annotation QA and guidelines', 'Computer vision data'] },
  { group: 'Ship it', label: 'ship', items: ['Next.js and React', 'Vercel and GitHub', 'Notion as a database', 'n8n', 'Proofs of concept'] }
];
